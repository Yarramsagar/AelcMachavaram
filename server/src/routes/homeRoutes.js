import { Router } from 'express';
import { getHomeContent, updateHomeContent } from '../controllers/homeController.js';
import requireAuth from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(getHomeContent));
router.put('/', requireAuth, requireAdmin, asyncHandler(updateHomeContent));

export default router;
