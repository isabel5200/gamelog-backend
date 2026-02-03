import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireAdmin } from '../middlewares/requireRole.middleware.js';
import { getAllGenresController, createGenreController, editGenreController, deleteGenreController } from '../controllers/genres.controller.js';

const router = Router();

router.get('/', authMiddleware, requireAdmin, getAllGenresController);

router.post('/', authMiddleware, requireAdmin, createGenreController);

router.put('/:id', authMiddleware, requireAdmin, editGenreController);

router.delete('/:id', authMiddleware, requireAdmin, deleteGenreController);

export default router;