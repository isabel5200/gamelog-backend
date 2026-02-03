import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireAdmin } from '../middlewares/requireRole.middleware.js';
import { getAllGamesController, createGameController, editGameController, deleteGameController } from '../controllers/games.controller.js';

const router = Router();

router.get('/', authMiddleware, requireAdmin, getAllGamesController);

router.post('/', authMiddleware, requireAdmin, createGameController);

router.put('/:id', authMiddleware, requireAdmin, editGameController);

router.delete('/:id', authMiddleware, requireAdmin, deleteGameController);

export default router;