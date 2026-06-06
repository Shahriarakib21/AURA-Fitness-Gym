import express from 'express';
import { 
  getWorkouts, createWorkout, toggleWorkoutCompleted, deleteWorkout 
} from '../controllers/workoutController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getWorkouts)
  .post(createWorkout);

router.route('/:id')
  .put(toggleWorkoutCompleted)
  .delete(deleteWorkout);

export default router;
