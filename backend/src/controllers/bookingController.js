import Booking from '../models/Booking.js';
import User from '../models/User.js';

export const getBookings = async (req, res, next) => {
  try {
    let query = { user: req.user.id };
    
    // If trainer is accessing, load sessions booked with them
    if (req.user.role === 'trainer') {
      query = { trainer: req.user.id };
    }

    const bookings = await Booking.find(query).populate('trainer user', 'name email image specialty');
    res.json({
      success: true,
      bookings
    });
  } catch (error) {
    next(error);
  }
};

export const createBooking = async (req, res, next) => {
  try {
    const { trainerId, date, time } = req.body;

    const trainer = await User.findOne({ _id: trainerId, role: 'trainer' });
    if (!trainer) {
      res.statusCode = 404;
      throw new Error('Coach registry entry not found');
    }

    const booking = await Booking.create({
      user: req.user.id,
      trainer: trainerId,
      date,
      time
    });

    res.status(201).json({
      success: true,
      booking
    });
  } catch (error) {
    next(error);
  }
};

export const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id });
    if (!booking) {
      res.statusCode = 404;
      throw new Error('Booking slot not found');
    }

    // Check permissions
    if (booking.user.toString() !== req.user.id && booking.trainer.toString() !== req.user.id && req.user.role !== 'admin') {
      res.statusCode = 403;
      throw new Error('Unauthorized cancel action');
    }

    await Booking.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    next(error);
  }
};
