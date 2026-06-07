import { Router } from 'express';
import { listMembers } from '../controllers/memberController.js';
import requireAuth from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();

router.get('/', requireAuth, requireAdmin, asyncHandler(listMembers));

export default router;
