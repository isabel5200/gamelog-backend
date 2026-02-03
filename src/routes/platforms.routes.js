import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireAdmin } from '../middlewares/requireRole.middleware.js';
import { getAllPlatformsController, createPlatformController, editPlatformController, deletePlatformController } from '../controllers/platforms.controller.js';

const router = Router();

router.get('/', authMiddleware, requireAdmin, getAllPlatformsController);

router.post('/', authMiddleware, requireAdmin, createPlatformController);

router.put('/:id', authMiddleware, requireAdmin, editPlatformController);

router.delete('/:id', authMiddleware, requireAdmin, deletePlatformController);

export default router;