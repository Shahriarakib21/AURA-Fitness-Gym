import express from 'express';
import { getMeals, createMeal, deleteMeal } from '../controllers/mealController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getMeals)
  .post(createMeal);

router.route('/:id')
  .delete(deleteMeal);

export default router;
