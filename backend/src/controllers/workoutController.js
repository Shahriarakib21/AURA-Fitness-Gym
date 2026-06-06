import Workout from '../models/Workout.js';

export const getWorkouts = async (req, res, next) => {
  try {
    const workouts = await Workout.find({ user: req.user.id });
    res.json({
      success: true,
      workouts
    });
  } catch (error) {
    next(error);
  }
};

export const createWorkout = async (req, res, next) => {
  try {
    const { name, sets, reps, date } = req.body;

    const workout = await Workout.create({
      user: req.user.id,
      name,
      sets,
      reps,
      date
    });

    res.status(201).json({
      success: true,
      workout
    });
  } catch (error) {
    next(error);
  }
};

export const toggleWorkoutCompleted = async (req, res, next) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id, user: req.user.id });
    if (!workout) {
      res.statusCode = 404;
      throw new Error('Workout log not found');
    }

    workout.completed = !workout.completed;
    await workout.save();

    res.json({
      success: true,
      workout
    });
  } catch (error) {
    next(error);
  }
};

export const deleteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!workout) {
      res.statusCode = 404;
      throw new Error('Workout log to delete was not found');
    }

    res.json({
      success: true,
      message: 'Workout removed successfully'
    });
  } catch (error) {
    next(error);
  }
};
