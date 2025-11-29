import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';
import * as brandAssetController from '../controllers/brandAsset.controller';

const router = Router();
router.use(authenticate);

router.get('/', asyncHandler(brandAssetController.getBrandAssets));
router.post('/', asyncHandler(brandAssetController.createBrandAsset));
router.get('/:id', asyncHandler(brandAssetController.getBrandAssetById));
router.patch('/:id', asyncHandler(brandAssetController.updateBrandAsset));
router.delete('/:id', asyncHandler(brandAssetController.deleteBrandAsset));

export default router;
