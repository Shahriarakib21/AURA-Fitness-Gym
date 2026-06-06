import User from '../models/User.js';
import Workout from '../models/Workout.js';
import Booking from '../models/Booking.js';
import Payment from '../models/Payment.js';

export const getAdminStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalTrainers = await User.countDocuments({ role: 'trainer' });
    const totalWorkouts = await Workout.countDocuments();
    const totalBookings = await Booking.countDocuments();

    // Sum payment amounts
    const payments = await Payment.find();
    const totalRevenue = payments.reduce((sum, pay) => sum + pay.amount, 0);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalTrainers,
        totalWorkouts,
        totalBookings,
        totalRevenue
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json({
      success: true,
      users
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUserByAdmin = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      res.statusCode = 404;
      throw new Error('User to remove not found');
    }
    res.json({
      success: true,
      message: 'User removed from registry'
    });
  } catch (error) {
    next(error);
  }
};
