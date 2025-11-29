import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';
import * as taskController from '../controllers/task.controller';

const router = Router();
router.use(authenticate);

router.get('/', asyncHandler(taskController.getTasks));
router.post('/', asyncHandler(taskController.createTask));
router.get('/my-tasks', asyncHandler(taskController.getMyTasks));
router.get('/:id', asyncHandler(taskController.getTaskById));
router.patch('/:id', asyncHandler(taskController.updateTask));
router.delete('/:id', asyncHandler(taskController.deleteTask));
router.post('/:id/assign', asyncHandler(taskController.assignTask));
router.delete('/:id/assign/:collaboratorId', asyncHandler(taskController.unassignTask));

export default router;
