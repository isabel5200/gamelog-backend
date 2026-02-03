import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requiredUser } from '../middlewares/requireRole.middleware.js';
import { getLibraryController, getLibraryGameController, addToLibraryController, updateLibraryGameController, removeGameFromLibraryController } from '../controllers/userLibrary.controller.js';

const router = Router();

router.get('/', authMiddleware, requiredUser, getLibraryController);

router.get('/:gameId', authMiddleware, requiredUser, getLibraryGameController);

router.post('/', authMiddleware, requiredUser, addToLibraryController);

router.put('/:gameId', authMiddleware, requiredUser, updateLibraryGameController);

router.delete('/:gameId', authMiddleware, requiredUser, removeGameFromLibraryController);

export default router;