import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { TaskStatus, Priority } from '@prisma/client';

const createTaskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  status: z.nativeEnum(TaskStatus).optional(),
  priority: z.nativeEnum(Priority).optional(),
  dueDate: z.string().datetime().optional(),
  timeEstimate: z.number().optional(),
  approvalRequired: z.boolean().optional(),
  brandComplianceCheck: z.boolean().optional(),
  campaignId: z.string().optional(),
});

export const getTasks = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const { status, priority, campaignId } = req.query;
  const tasks = await prisma.task.findMany({
    where: {
      organizationId: req.user.organizationId,
      ...(status && { status: status as TaskStatus }),
      ...(priority && { priority: priority as Priority }),
      ...(campaignId && { campaignId: campaignId as string }),
    },
    include: {
      campaign: { select: { id: true, name: true } },
      creator: { select: { id: true, firstName: true, lastName: true } },
      assignments: { include: { collaborator: { include: { user: true } } } },
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ tasks });
};

export const getMyTasks = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const collaborator = await prisma.collaborator.findUnique({
    where: { userId: req.user.id },
  });

  if (!collaborator) throw new AppError(404, 'Collaborator profile not found');

  const tasks = await prisma.task.findMany({
    where: {
      organizationId: req.user.organizationId,
      assignments: { some: { collaboratorId: collaborator.id } },
      status: { not: 'COMPLETE' },
    },
    include: {
      campaign: { select: { id: true, name: true } },
      assignments: { where: { collaboratorId: collaborator.id } },
    },
    orderBy: { dueDate: 'asc' },
  });

  res.json({ tasks });
};

export const createTask = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = createTaskSchema.parse(req.body);
  const task = await prisma.task.create({
    data: {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    },
    include: {
      campaign: { select: { id: true, name: true } },
      creator: { select: { id: true, firstName: true, lastName: true } },
    },
  });

  res.status(201).json({ message: 'Task created successfully', task });
};

export const getTaskById = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const task = await prisma.task.findFirst({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    include: {
      campaign: { select: { id: true, name: true } },
      creator: { select: { id: true, firstName: true, lastName: true } },
      assignments: { include: { collaborator: { include: { user: true } } } },
      brandAssets: { include: { asset: true } },
    },
  });

  if (!task) throw new AppError(404, 'Task not found');
  res.json({ task });
};

export const updateTask = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const data = createTaskSchema.partial().parse(req.body);
  const task = await prisma.task.updateMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
    data: {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      completedAt: data.status === 'COMPLETE' ? new Date() : undefined,
    },
  });

  if (task.count === 0) throw new AppError(404, 'Task not found');
  res.json({ message: 'Task updated successfully' });
};

export const deleteTask = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const task = await prisma.task.deleteMany({
    where: { id: req.params.id, organizationId: req.user.organizationId },
  });

  if (task.count === 0) throw new AppError(404, 'Task not found');
  res.json({ message: 'Task deleted successfully' });
};

export const assignTask = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  const { collaboratorId, notes } = req.body;
  await prisma.taskAssignment.create({
    data: { taskId: req.params.id, collaboratorId, notes },
  });

  res.json({ message: 'Task assigned successfully' });
};

export const unassignTask = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, 'Not authenticated');

  await prisma.taskAssignment.delete({
    where: {
      taskId_collaboratorId: {
        taskId: req.params.id,
        collaboratorId: req.params.collaboratorId,
      },
    },
  });

  res.json({ message: 'Task unassigned successfully' });
};
