import { Router } from 'express';
import {
  createQuiz,
  deleteQuiz,
  duplicateQuiz,
  listQuizzes,
  publishQuiz,
  submitQuizAnswer,
  submitQuizAttempt,
  unpublishQuiz,
  updateQuiz
} from '../controllers/quizController.js';
import requireAuth from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(listQuizzes));
router.post('/', requireAuth, requireAdmin, asyncHandler(createQuiz));
router.put('/:id', requireAuth, requireAdmin, asyncHandler(updateQuiz));
router.delete('/:id', requireAuth, requireAdmin, asyncHandler(deleteQuiz));
router.post('/:id/duplicate', requireAuth, requireAdmin, asyncHandler(duplicateQuiz));
router.post('/:id/publish', requireAuth, requireAdmin, asyncHandler(publishQuiz));
router.post('/:id/unpublish', requireAuth, requireAdmin, asyncHandler(unpublishQuiz));
router.post('/:id/submit', asyncHandler(submitQuizAnswer));
router.post('/:id/attempts', requireAuth, asyncHandler(submitQuizAttempt));

export default router;
