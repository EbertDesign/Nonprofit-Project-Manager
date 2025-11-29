import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { AssetType, UsageRights, BrandComplianceStatus } from '@prisma/client';

const createBrandAssetSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  type: z.nativeEnum(AssetType),
  fileUrl: z.string().url(),
  fileName: z.string(),
  fileSize: z.number(),
  mimeType: z.string(),
  usageRights: z.nativeEnum(UsageRights).optional(),
  version: z.string().optional(),
  approvalStatus: z.nativeEnum(BrandComplianceStatus).optional(),
  tags: z.array(z.string()).optional(),
});

export const getBrandAssets = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const { type, tags, approvalStatus } = req.query;
  const brandAssets = await prisma.brandAsset.findMany({
    where: {
      organizationId: req.user.organizationId,
      ...(type && { type: type as AssetType }),
      ...(approvalStatus && { approvalStatus: approvalStatus as BrandComplianceStatus }),
      ...(tags && { tags: { hasSome: (tags as string).split(',') } }),
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ brandAssets });
};

export const createBrandAsset = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = createBrandAssetSchema.parse(req.body);
  const brandAsset = await prisma.brandAsset.create({
    data: {
      ...data,
      organizationId: req.user.organizationId,
    },
  });

  res.status(201).json({ message: 'Brand asset created successfully', brandAsset });
};

export const getBrandAssetById = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const brandAsset = await prisma.brandAsset.findFirst({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    include: {
      campaigns: { include: { campaign: { select: { id: true, name: true } } } },
      tasks: { include: { task: { select: { id: true, title: true } } } },
      content: { include: { content: { select: { id: true, title: true } } } },
    },
  });

  if (!brandAsset) throw new AppError(404, 'Brand asset not found');
  res.json({ brandAsset });
};

export const updateBrandAsset = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = createBrandAssetSchema.partial().parse(req.body);
  const brandAsset = await prisma.brandAsset.updateMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    data,
  });

  if (brandAsset.count === 0) throw new AppError(404, 'Brand asset not found');
  res.json({ message: 'Brand asset updated successfully' });
};

export const deleteBrandAsset = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const brandAsset = await prisma.brandAsset.deleteMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
  });

  if (brandAsset.count === 0) throw new AppError(404, 'Brand asset not found');
  res.json({ message: 'Brand asset deleted successfully' });
};
