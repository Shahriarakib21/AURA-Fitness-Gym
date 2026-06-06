import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import Stripe from 'stripe';

import { connectDB } from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import workoutRoutes from './src/routes/workoutRoutes.js';
import mealRoutes from './src/routes/mealRoutes.js';
import bookingRoutes from './src/routes/bookingRoutes.js';
import adminRoutes from './src/routes/adminRoutes.js';
import { errorHandler } from './src/middleware/errorMiddleware.js';
import Payment from './src/models/Payment.js';
import { protect } from './src/middleware/authMiddleware.js';

// Load Env
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
const server = http.createServer(app);

// Socket.io Real-time connection
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// API Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 100, // max 100 reqs per IP
  message: 'Too many requests from this IP. Please try again later.'
});
app.use('/api', limiter);

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/admin', adminRoutes);

// Stripe Simulator route
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'mock_key');
app.post('/api/payments/checkout', protect, async (req, res, next) => {
  try {
    const { plan, amount } = req.body;

    // Simulate payment register in database
    const payment = await Payment.create({
      user: req.user.id,
      amount,
      plan,
      status: 'completed',
      stripeSessionId: `cs_test_${Date.now()}`
    });

    res.json({
      success: true,
      message: 'Checkout processed successfully (Mock Stripe Mode)',
      payment
    });
  } catch (error) {
    next(error);
  }
});

// Socket.io real-time chat & alerts orchestrator
io.on('connection', (socket) => {
  console.log(`Socket Connected: ${socket.id}`);

  // User joins room
  socket.on('join', (userId) => {
    socket.join(userId);
    console.log(`User joined socket room: ${userId}`);
  });

  // Client messages trainer
  socket.on('message', ({ senderId, receiverId, text }) => {
    // Send to specific receiver's socket room
    io.to(receiverId).emit('message', {
      senderId,
      text,
      createdAt: new Date()
    });
    console.log(`Message routed from ${senderId} to ${receiverId}: ${text}`);
  });

  socket.on('disconnect', () => {
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server executing in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
