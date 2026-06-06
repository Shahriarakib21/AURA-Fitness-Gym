import express from 'express';
import { 
  registerUser, loginUser, getMe, updateMe, getAllTrainers 
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);
router.get('/trainers', getAllTrainers);

export default router;
