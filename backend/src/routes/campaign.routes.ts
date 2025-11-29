import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';
import * as campaignController from '../controllers/campaign.controller';

const router = Router();
router.use(authenticate);

router.get('/', asyncHandler(campaignController.getCampaigns));
router.post('/', asyncHandler(campaignController.createCampaign));
router.get('/:id', asyncHandler(campaignController.getCampaignById));
router.patch('/:id', asyncHandler(campaignController.updateCampaign));
router.delete('/:id', asyncHandler(campaignController.deleteCampaign));
router.post('/:id/collaborators', asyncHandler(campaignController.addCollaborator));
router.delete('/:id/collaborators/:collaboratorId', asyncHandler(campaignController.removeCollaborator));

export default router;
