import mongoose from 'mongoose';

const workoutSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  trainer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  date: {
    type: String, // "Monday", "Tuesday", etc., or Date string
    required: true
  },
  name: {
    type: String,
    required: true
  },
  sets: {
    type: Number,
    required: true,
    default: 4
  },
  reps: {
    type: Number,
    required: true,
    default: 10
  },
  completed: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const Workout = mongoose.model('Workout', workoutSchema);
export default Workout;
