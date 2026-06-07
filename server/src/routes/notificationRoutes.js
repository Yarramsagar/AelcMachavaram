import { Router } from 'express';
import { createNotification, deleteNotification, listNotifications } from '../controllers/notificationController.js';
import requireAuth from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();

router.get('/', requireAuth, asyncHandler(listNotifications));
router.post('/', requireAuth, requireAdmin, asyncHandler(createNotification));
router.delete('/:id', requireAuth, requireAdmin, asyncHandler(deleteNotification));

export default router;
