import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { CollaboratorType, AvailabilityStatus } from '@prisma/client';

const updateCollaboratorSchema = z.object({
  skills: z.array(z.string()).optional(),
  maxWeeklyHours: z.number().optional(),
  availabilityStatus: z.nativeEnum(AvailabilityStatus).optional(),
  contactEmail: z.string().email().optional(),
  contactPhone: z.string().optional(),
  bio: z.string().optional(),
});

export const getCollaborators = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const { type, availabilityStatus, skills } = req.query;
  const collaborators = await prisma.collaborator.findMany({
    where: {
      organizationId: req.user.organizationId,
      ...(type && { type: type as CollaboratorType }),
      ...(availabilityStatus && { availabilityStatus: availabilityStatus as AvailabilityStatus }),
      ...(skills && { skills: { hasSome: (skills as string).split(',') } }),
    },
    include: {
      user: { select: { id: true, firstName: true, lastName: true, email: true, avatar: true } },
      _count: { select: { assignedTasks: true, campaigns: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ collaborators });
};

export const getCollaboratorById = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const collaborator = await prisma.collaborator.findFirst({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    include: {
      user: { select: { id: true, firstName: true, lastName: true, email: true, avatar: true } },
      assignedTasks: {
        include: {
          task: {
            include: { campaign: { select: { id: true, name: true } } },
          },
        },
      },
      campaigns: { include: { campaign: { select: { id: true, name: true, status: true } } } },
    },
  });

  if (!collaborator) throw new AppError(404, 'Collaborator not found');
  res.json({ collaborator });
};

export const updateCollaborator = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = updateCollaboratorSchema.parse(req.body);
  const collaborator = await prisma.collaborator.updateMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    data,
  });

  if (collaborator.count === 0) throw new AppError(404, 'Collaborator not found');
  res.json({ message: 'Collaborator updated successfully' });
};
