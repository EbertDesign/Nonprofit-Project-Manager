import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { ContentType, ContentStatus, BrandComplianceStatus } from '@prisma/client';

const createContentSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  type: z.nativeEnum(ContentType),
  status: z.nativeEnum(ContentStatus).optional(),
  channels: z.array(z.string()).optional(),
  publishDate: z.string().datetime().optional(),
  brandComplianceStatus: z.nativeEnum(BrandComplianceStatus).optional(),
  campaignId: z.string().optional(),
  taskId: z.string().optional(),
  assignedTo: z.string().optional(),
});

export const getContent = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const { status, type, campaignId } = req.query;
  const content = await prisma.content.findMany({
    where: {
      organizationId: req.user.organizationId,
      ...(status && { status: status as ContentStatus }),
      ...(type && { type: type as ContentType }),
      ...(campaignId && { campaignId: campaignId as string }),
    },
    include: {
      campaign: { select: { id: true, name: true } },
      creator: { select: { id: true, firstName: true, lastName: true } },
      assignee: { include: { user: { select: { id: true, firstName: true, lastName: true } } } },
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ content });
};

export const createContent = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = createContentSchema.parse(req.body);
  const content = await prisma.content.create({
    data: {
      ...data,
      publishDate: data.publishDate ? new Date(data.publishDate) : undefined,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    },
    include: {
      campaign: { select: { id: true, name: true } },
      creator: { select: { id: true, firstName: true, lastName: true } },
    },
  });

  res.status(201).json({ message: 'Content created successfully', content });
};

export const getContentById = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const content = await prisma.content.findFirst({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    include: {
      campaign: { select: { id: true, name: true } },
      task: { select: { id: true, title: true } },
      creator: { select: { id: true, firstName: true, lastName: true } },
      assignee: { include: { user: { select: { id: true, firstName: true, lastName: true } } } },
      brandAssets: { include: { asset: true } },
    },
  });

  if (!content) throw new AppError(404, 'Content not found');
  res.json({ content });
};

export const updateContent = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = createContentSchema.partial().parse(req.body);
  const content = await prisma.content.updateMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    data: {
      ...data,
      publishDate: data.publishDate ? new Date(data.publishDate) : undefined,
      publishedAt: data.status === 'PUBLISHED' ? new Date() : undefined,
    },
  });

  if (content.count === 0) throw new AppError(404, 'Content not found');
  res.json({ message: 'Content updated successfully' });
};

export const deleteContent = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const content = await prisma.content.deleteMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
  });

  if (content.count === 0) throw new AppError(404, 'Content not found');
  res.json({ message: 'Content deleted successfully' });
};
