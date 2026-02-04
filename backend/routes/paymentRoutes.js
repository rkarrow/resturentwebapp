import express from 'express';
import {
  createPayment,
  getPaymentByOrderId,
  getUserPayments,
  updatePaymentStatus,
  updateOrderStatus,
  getAllPayments,
  getPaymentStats
} from '../controllers/paymentController.js';
import adminMiddleware from '../middleware/adminMiddleware.js';

const router = express.Router();

// Public routes
router.post('/create', createPayment);
router.get('/order/:orderId', getPaymentByOrderId);

// User routes
router.get('/user/:userId', getUserPayments);

// Admin routes (protected)
router.get('/admin/all', adminMiddleware, getAllPayments);
router.get('/admin/stats', adminMiddleware, getPaymentStats);
router.patch('/status/:orderId', adminMiddleware, updatePaymentStatus);
router.patch('/order-status/:orderId', adminMiddleware, updateOrderStatus);

export default router;
