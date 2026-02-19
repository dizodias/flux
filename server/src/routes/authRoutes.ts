import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();
const authController = new AuthController();

// POST /api/auth/register
router.post('/register', (req, res) => authController.register(req, res));

// POST /api/auth/login
router.post('/login', (req, res) => authController.login(req, res));

// PUT /api/auth/profile - Update user profile (protected route)
router.get('/profile', protect, (req, res) => authController.getProfile(req, res));
router.put('/profile', protect, (req, res) => authController.updateProfile(req, res));

export default router;