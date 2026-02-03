import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireAdmin } from '../middlewares/requireRole.middleware.js';
import { getAllStatusesController } from '../controllers/statuses.controller.js';

const router = Router();

router.get('/', authMiddleware, requireAdmin, getAllStatusesController);

export default router;