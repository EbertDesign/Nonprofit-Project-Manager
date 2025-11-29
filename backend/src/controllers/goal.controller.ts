import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { GoalType, GoalStatus } from '@prisma/client';

const createGoalSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  type: z.nativeEnum(GoalType),
  targetMetric: z.number().optional(),
  currentProgress: z.number().optional(),
  unit: z.string().optional(),
  deadline: z.string().datetime().optional(),
  status: z.nativeEnum(GoalStatus).optional(),
});

export const getGoals = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const { type, status } = req.query;
  const goals = await prisma.goal.findMany({
    where: {
      organizationId: req.user.organizationId,
      ...(type && { type: type as GoalType }),
      ...(status && { status: status as GoalStatus }),
    },
    include: {
      _count: { select: { campaigns: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ goals });
};

export const createGoal = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = createGoalSchema.parse(req.body);
  const goal = await prisma.goal.create({
    data: {
      ...data,
      deadline: data.deadline ? new Date(data.deadline) : undefined,
      organizationId: req.user.organizationId,
    },
  });

  res.status(201).json({ message: 'Goal created successfully', goal });
};

export const getGoalById = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const goal = await prisma.goal.findFirst({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    include: {
      campaigns: { include: { campaign: { select: { id: true, name: true, status: true } } } },
    },
  });

  if (!goal) throw new AppError(404, 'Goal not found');
  res.json({ goal });
};

export const updateGoal = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = createGoalSchema.partial().parse(req.body);
  const goal = await prisma.goal.updateMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    data: {
      ...data,
      deadline: data.deadline ? new Date(data.deadline) : undefined,
    },
  });

  if (goal.count === 0) throw new AppError(404, 'Goal not found');
  res.json({ message: 'Goal updated successfully' });
};

export const deleteGoal = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const goal = await prisma.goal.deleteMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
  });

  if (goal.count === 0) throw new AppError(404, 'Goal not found');
  res.json({ message: 'Goal deleted successfully' });
};
