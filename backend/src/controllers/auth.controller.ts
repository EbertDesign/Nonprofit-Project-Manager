import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { hashPassword, comparePassword } from '../utils/password';
import { generateToken } from '../utils/jwt';
import { UserRole } from '@prisma/client';

// Validation schemas
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  organizationName: z.string().min(1),
  organizationSlug: z.string().min(1).regex(/^[a-z0-9-]+$/),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

/**
 * Register a new user and organization
 */
export const register = async (req: Request, res: Response) => {
  // Validate input
  const data = registerSchema.parse(req.body);

  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existingUser) {
    throw new AppError(400, 'User with this email already exists');
  }

  // Check if organization slug is taken
  const existingOrg = await prisma.organization.findUnique({
    where: { slug: data.organizationSlug },
  });

  if (existingOrg) {
    throw new AppError(400, 'Organization slug already taken');
  }

  // Hash password
  const passwordHash = await hashPassword(data.password);

  // Create organization and user in a transaction
  const result = await prisma.$transaction(async (tx) => {
    // Create organization
    const organization = await tx.organization.create({
      data: {
        name: data.organizationName,
        slug: data.organizationSlug,
      },
    });

    // Create user as ORG_ADMIN
    const user = await tx.user.create({
      data: {
        email: data.email,
        passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
        role: UserRole.ORG_ADMIN,
        organizationId: organization.id,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        organizationId: true,
      },
    });

    // Create collaborator profile
    await tx.collaborator.create({
      data: {
        userId: user.id,
        organizationId: organization.id,
        type: 'STAFF',
        skills: [],
      },
    });

    return { user, organization };
  });

  // Generate token
  const token = generateToken({
    userId: result.user.id,
    email: result.user.email,
  });

  res.status(201).json({
    message: 'Registration successful',
    user: result.user,
    organization: result.organization,
    token,
  });
};

/**
 * Login user
 */
export const login = async (req: Request, res: Response) => {
  // Validate input
  const data = loginSchema.parse(req.body);

  // Find user
  const user = await prisma.user.findUnique({
    where: { email: data.email },
    include: {
      organization: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
    },
  });

  if (!user) {
    throw new AppError(401, 'Invalid credentials');
  }

  // Check password
  const isPasswordValid = await comparePassword(data.password, user.passwordHash);
  if (!isPasswordValid) {
    throw new AppError(401, 'Invalid credentials');
  }

  // Check if user is active
  if (!user.isActive) {
    throw new AppError(401, 'Account is inactive');
  }

  // Update last login
  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  // Generate token
  const token = generateToken({
    userId: user.id,
    email: user.email,
  });

  res.json({
    message: 'Login successful',
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      organizationId: user.organizationId,
    },
    organization: user.organization,
    token,
  });
};

/**
 * Get current user
 */
export const getCurrentUser = async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AppError(401, 'Not authenticated');
  }

  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      avatar: true,
      role: true,
      organizationId: true,
      organization: {
        select: {
          id: true,
          name: true,
          slug: true,
          logo: true,
        },
      },
      collaborator: {
        select: {
          id: true,
          type: true,
          skills: true,
          availabilityStatus: true,
        },
      },
    },
  });

  if (!user) {
    throw new AppError(404, 'User not found');
  }

  res.json({ user });
};

/**
 * Refresh token
 */
export const refreshToken = async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AppError(401, 'Not authenticated');
  }

  const token = generateToken({
    userId: req.user.id,
    email: req.user.email,
  });

  res.json({ token });
};

/**
 * Logout (client-side token deletion)
 */
export const logout = async (req: Request, res: Response) => {
  res.json({ message: 'Logout successful' });
};
