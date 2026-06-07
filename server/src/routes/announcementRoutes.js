import { Router } from 'express';
import {
  createAnnouncement,
  deleteAnnouncement,
  listAnnouncements,
  publishAnnouncement,
  unpublishAnnouncement,
  updateAnnouncement
} from '../controllers/announcementController.js';
import requireAuth from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(listAnnouncements));
router.post('/', requireAuth, requireAdmin, asyncHandler(createAnnouncement));
router.put('/:id', requireAuth, requireAdmin, asyncHandler(updateAnnouncement));
router.delete('/:id', requireAuth, requireAdmin, asyncHandler(deleteAnnouncement));
router.post('/:id/publish', requireAuth, requireAdmin, asyncHandler(publishAnnouncement));
router.post('/:id/unpublish', requireAuth, requireAdmin, asyncHandler(unpublishAnnouncement));

export default router;
