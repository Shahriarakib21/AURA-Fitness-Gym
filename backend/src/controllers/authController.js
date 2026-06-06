import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.statusCode = 400;
      throw new Error('User already exists in session registry');
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'user'
    });

    if (user) {
      res.status(201).json({
        success: true,
        token: generateToken(user._id),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } else {
      res.statusCode = 400;
      throw new Error('Invalid user details submitted');
    }
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (user && (await user.matchPassword(password))) {
      res.json({
        success: true,
        token: generateToken(user._id),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } else {
      res.statusCode = 401;
      throw new Error('Invalid email or password combination');
    }
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (user) {
      res.json({
        success: true,
        user
      });
    } else {
      res.statusCode = 404;
      throw new Error('Profile session not found');
    }
  } catch (error) {
    next(error);
  }
};

export const updateMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (user) {
      user.name = req.body.name || user.name;
      user.weight = req.body.weight || user.weight;
      user.height = req.body.height || user.height;
      user.waterLogged = req.body.waterLogged !== undefined ? req.body.waterLogged : user.waterLogged;
      user.caloriesLogged = req.body.caloriesLogged !== undefined ? req.body.caloriesLogged : user.caloriesLogged;

      const updatedUser = await user.save();
      res.json({
        success: true,
        user: updatedUser
      });
    } else {
      res.statusCode = 404;
      throw new Error('User registry update target not found');
    }
  } catch (error) {
    next(error);
  }
};

export const getAllTrainers = async (req, res, next) => {
  try {
    const trainers = await User.find({ role: 'trainer' });
    res.json({
      success: true,
      trainers
    });
  } catch (error) {
    next(error);
  }
};
