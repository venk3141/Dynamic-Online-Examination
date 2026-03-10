import { Router } from 'express';
import { createExam, getExams, submitAttempt } from '../controllers/examController';
import { authenticateToken, requireRole } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', getExams);

// Only EXAMINER and ADMIN can create exams
router.post('/', authenticateToken, requireRole('EXAMINER'), createExam);

// Any authenticated user (STUDENT) can submit an attempt
router.post('/submit', authenticateToken, submitAttempt);

export default router;
