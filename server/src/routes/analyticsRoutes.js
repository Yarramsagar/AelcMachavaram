import { Router } from 'express';
import { getQuizAnalytics } from '../controllers/analyticsController.js';
import requireAuth from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();

router.get('/quizzes', requireAuth, requireAdmin, asyncHandler(getQuizAnalytics));

export default router;
