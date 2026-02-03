import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { getUserByIdController } from '../controllers/users.controller.js';

const router = Router();

router.get('/', authMiddleware, getUserByIdController);

export default router;