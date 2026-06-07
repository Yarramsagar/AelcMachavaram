import { Router } from 'express';
import { createEvent, deleteEvent, listEvents, publishEvent, unpublishEvent, updateEvent } from '../controllers/eventController.js';
import requireAuth from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(listEvents));
router.post('/', requireAuth, requireAdmin, asyncHandler(createEvent));
router.put('/:id', requireAuth, requireAdmin, asyncHandler(updateEvent));
router.delete('/:id', requireAuth, requireAdmin, asyncHandler(deleteEvent));
router.post('/:id/publish', requireAuth, requireAdmin, asyncHandler(publishEvent));
router.post('/:id/unpublish', requireAuth, requireAdmin, asyncHandler(unpublishEvent));

export default router;
