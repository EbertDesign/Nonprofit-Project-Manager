import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { CampaignStatus, CampaignType, Priority } from '@prisma/client';

const createCampaignSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  status: z.nativeEnum(CampaignStatus).optional(),
  priority: z.nativeEnum(Priority).optional(),
  type: z.nativeEnum(CampaignType),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  budgetAllocated: z.number().optional(),
  targetAudience: z.array(z.string()).optional(),
  successMetrics: z.string().optional(),
  parentCampaignId: z.string().optional(),
});

export const getCampaigns = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const { status, type, priority } = req.query;
  const campaigns = await prisma.campaign.findMany({
    where: {
      organizationId: req.user.organizationId,
      ...(status && { status: status as CampaignStatus }),
      ...(type && { type: type as CampaignType }),
      ...(priority && { priority: priority as Priority }),
    },
    include: {
      creator: { select: { id: true, firstName: true, lastName: true } },
      _count: { select: { tasks: true, collaborators: true, content: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ campaigns });
};

export const createCampaign = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = createCampaignSchema.parse(req.body);
  const campaign = await prisma.campaign.create({
    data: {
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    },
    include: {
      creator: { select: { id: true, firstName: true, lastName: true } },
    },
  });

  res.status(201).json({ message: 'Campaign created successfully', campaign });
};

export const getCampaignById = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const campaign = await prisma.campaign.findFirst({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    include: {
      creator: { select: { id: true, firstName: true, lastName: true } },
      tasks: { include: { assignments: { include: { collaborator: true } } } },
      collaborators: { include: { collaborator: { include: { user: true } } } },
      content: true,
      goals: { include: { goal: true } },
      brandAssets: { include: { asset: true } },
      parentCampaign: { select: { id: true, name: true } },
      childCampaigns: { select: { id: true, name: true, status: true } },
    },
  });

  if (!campaign) throw new AppError(404, 'Campaign not found');
  res.json({ campaign });
};

export const updateCampaign = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = createCampaignSchema.partial().parse(req.body);
  const campaign = await prisma.campaign.updateMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    data: {
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
    },
  });

  if (campaign.count === 0) throw new AppError(404, 'Campaign not found');
  res.json({ message: 'Campaign updated successfully' });
};

export const deleteCampaign = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const campaign = await prisma.campaign.deleteMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
  });

  if (campaign.count === 0) throw new AppError(404, 'Campaign not found');
  res.json({ message: 'Campaign deleted successfully' });
};

export const addCollaborator = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const { collaboratorId, role } = req.body;
  await prisma.campaignCollaborator.create({
    data: { campaignId: req.params.id, collaboratorId, role },
  });

  res.json({ message: 'Collaborator added to campaign' });
};

export const removeCollaborator = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  await prisma.campaignCollaborator.delete({
    where: {
      campaignId_collaboratorId: {
        campaignId: req.params.id,
        collaboratorId: req.params.collaboratorId,
      },
    },
  });

  res.json({ message: 'Collaborator removed from campaign' });
};
