import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';
import * as collaboratorController from '../controllers/collaborator.controller';

const router = Router();
router.use(authenticate);

router.get('/', asyncHandler(collaboratorController.getCollaborators));
router.get('/:id', asyncHandler(collaboratorController.getCollaboratorById));
router.patch('/:id', asyncHandler(collaboratorController.updateCollaborator));

export default router;
