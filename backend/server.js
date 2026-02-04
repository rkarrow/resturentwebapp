import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';


import authRoutes from './routes/authRoutes.js';
import restaurantRoutes from './routes/restaurantRoutes.js';
import menuRoutes from './routes/menuRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';


dotenv.config();

// Debug: Check if MONGO_URI is loaded (without showing sensitive data)
if (process.env.MONGO_URI) {
  const uriParts = process.env.MONGO_URI.split('@');
  console.log(`MongoDB URI loaded: ${uriParts[0]}@***`);
} else {
  console.warn('Warning: MONGO_URI not found in environment variables');
}

connectDB();


const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);


const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  .on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Please either:`);
      console.error(`1. Stop the other process using port ${PORT}`);
      console.error(`2. Set a different PORT in your .env file`);
      process.exit(1);
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });