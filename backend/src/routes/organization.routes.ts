import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate, authorize, checkOrganizationAccess } from '../middleware/auth';
import * as organizationController from '../controllers/organization.controller';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get current organization
router.get('/current', asyncHandler(organizationController.getCurrentOrganization));

// Update current organization (ORG_ADMIN only)
router.patch(
  '/current',
  authorize('ORG_ADMIN', 'SUPER_ADMIN'),
  asyncHandler(organizationController.updateCurrentOrganization)
);

// Get organization stats/dashboard
router.get('/current/stats', asyncHandler(organizationController.getOrganizationStats));

export default router;
