import NutritionPlan from '../models/NutritionPlan.js';

export const getMeals = async (req, res, next) => {
  try {
    const meals = await NutritionPlan.find({ user: req.user.id });
    res.json({
      success: true,
      meals
    });
  } catch (error) {
    next(error);
  }
};

export const createMeal = async (req, res, next) => {
  try {
    const { name, calories, protein, mealType } = req.body;

    const meal = await NutritionPlan.create({
      user: req.user.id,
      name,
      calories,
      protein,
      mealType
    });

    res.status(201).json({
      success: true,
      meal
    });
  } catch (error) {
    next(error);
  }
};

export const deleteMeal = async (req, res, next) => {
  try {
    const meal = await NutritionPlan.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!meal) {
      res.statusCode = 404;
      throw new Error('Meal record not found');
    }

    res.json({
      success: true,
      message: 'Meal removed successfully'
    });
  } catch (error) {
    next(error);
  }
};
