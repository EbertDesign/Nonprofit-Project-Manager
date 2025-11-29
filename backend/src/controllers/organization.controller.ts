import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';

const updateOrgSchema = z.object({
  name: z.string().min(1).optional(),
  logo: z.string().url().optional(),
  website: z.string().url().optional(),
  industry: z.string().optional(),
  size: z.string().optional(),
});

/**
 * Get current user's organization
 */
export const getCurrentOrganization = async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AppError(401, 'Not authenticated');
  }

  const organization = await prisma.organization.findUnique({
    where: { id: req.user.organizationId },
    include: {
      _count: {
        select: {
          users: true,
          campaigns: true,
          tasks: true,
          collaborators: true,
          brandAssets: true,
          content: true,
          goals: true,
        },
      },
    },
  });

  if (!organization) {
    throw new AppError(404, 'Organization not found');
  }

  res.json({ organization });
};

/**
 * Update current organization
 */
export const updateCurrentOrganization = async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AppError(401, 'Not authenticated');
  }

  const data = updateOrgSchema.parse(req.body);

  const organization = await prisma.organization.update({
    where: { id: req.user.organizationId },
    data,
  });

  res.json({
    message: 'Organization updated successfully',
    organization,
  });
};

/**
 * Get organization statistics for dashboard
 */
export const getOrganizationStats = async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AppError(401, 'Not authenticated');
  }

  const orgId = req.user.organizationId;

  // Get various counts and stats
  const [
    totalCampaigns,
    activeCampaigns,
    totalTasks,
    completedTasks,
    totalCollaborators,
    activeVolunteers,
    totalContent,
    publishedContent,
    totalGoals,
    completedGoals,
  ] = await Promise.all([
    prisma.campaign.count({ where: { organizationId: orgId } }),
    prisma.campaign.count({ where: { organizationId: orgId, status: 'ACTIVE' } }),
    prisma.task.count({ where: { organizationId: orgId } }),
    prisma.task.count({ where: { organizationId: orgId, status: 'COMPLETE' } }),
    prisma.collaborator.count({ where: { organizationId: orgId } }),
    prisma.collaborator.count({
      where: { organizationId: orgId, type: 'VOLUNTEER', availabilityStatus: 'AVAILABLE' },
    }),
    prisma.content.count({ where: { organizationId: orgId } }),
    prisma.content.count({ where: { organizationId: orgId, status: 'PUBLISHED' } }),
    prisma.goal.count({ where: { organizationId: orgId } }),
    prisma.goal.count({ where: { organizationId: orgId, status: 'COMPLETE' } }),
  ]);

  // Get recent campaigns
  const recentCampaigns = await prisma.campaign.findMany({
    where: { organizationId: orgId },
    orderBy: { createdAt: 'desc' },
    take: 5,
    select: {
      id: true,
      name: true,
      status: true,
      type: true,
      priority: true,
      startDate: true,
      endDate: true,
    },
  });

  // Get upcoming tasks
  const upcomingTasks = await prisma.task.findMany({
    where: {
      organizationId: orgId,
      status: { not: 'COMPLETE' },
      dueDate: { gte: new Date() },
    },
    orderBy: { dueDate: 'asc' },
    take: 10,
    select: {
      id: true,
      title: true,
      status: true,
      priority: true,
      dueDate: true,
      campaign: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  res.json({
    stats: {
      campaigns: {
        total: totalCampaigns,
        active: activeCampaigns,
      },
      tasks: {
        total: totalTasks,
        completed: completedTasks,
        completionRate: totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0,
      },
      collaborators: {
        total: totalCollaborators,
        activeVolunteers,
      },
      content: {
        total: totalContent,
        published: publishedContent,
      },
      goals: {
        total: totalGoals,
        completed: completedGoals,
      },
    },
    recentCampaigns,
    upcomingTasks,
  });
};
