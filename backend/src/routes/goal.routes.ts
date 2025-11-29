import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';
import * as goalController from '../controllers/goal.controller';

const router = Router();
router.use(authenticate);

router.get('/', asyncHandler(goalController.getGoals));
router.post('/', asyncHandler(goalController.createGoal));
router.get('/:id', asyncHandler(goalController.getGoalById));
router.patch('/:id', asyncHandler(goalController.updateGoal));
router.delete('/:id', asyncHandler(goalController.deleteGoal));

export default router;
