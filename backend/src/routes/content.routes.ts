import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';
import * as contentController from '../controllers/content.controller';

const router = Router();
router.use(authenticate);

router.get('/', asyncHandler(contentController.getContent));
router.post('/', asyncHandler(contentController.createContent));
router.get('/:id', asyncHandler(contentController.getContentById));
router.patch('/:id', asyncHandler(contentController.updateContent));
router.delete('/:id', asyncHandler(contentController.deleteContent));

export default router;
