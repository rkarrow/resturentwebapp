import Payment from '../models/Payment.js';

// Create a new payment
export const createPayment = async (req, res) => {
  try {
    const { 
      orderId, 
      userId,
      items, 
      customer, 
      paymentDetails, 
      amount,
      deliveryInfo
    } = req.body;

    // Validate required fields
    if (!orderId || !items || !customer || !paymentDetails || !amount) {
      return res.status(400).json({ 
        success: false,
        message: 'Missing required fields' 
      });
    }

    // Mask card number for security
    let cardLastFour = '';
    if (paymentDetails.method === 'card' && paymentDetails.cardNumber) {
      cardLastFour = paymentDetails.cardNumber.slice(-4);
    }

    // Create payment record
    const payment = new Payment({
      orderId,
      userId: userId || null,
      items,
      customer,
      paymentDetails: {
        method: paymentDetails.method,
        cardName: paymentDetails.cardName || null,
        cardLastFour: cardLastFour,
        cardBrand: paymentDetails.cardBrand || null,
        transactionId: `TXN-${Date.now()}`,
        status: 'completed'
      },
      amount,
      deliveryInfo
    });

    await payment.save();

    return res.status(201).json({
      success: true,
      message: 'Payment created successfully',
      payment: {
        orderId: payment.orderId,
        status: payment.paymentDetails.status,
        transactionId: payment.paymentDetails.transactionId,
        amount: payment.amount.total
      }
    });
  } catch (error) {
    console.error('Payment creation error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create payment',
      error: error.message
    });
  }
};

// Get payment by order ID
export const getPaymentByOrderId = async (req, res) => {
  try {
    const { orderId } = req.params;

    const payment = await Payment.findOne({ orderId });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    return res.status(200).json({
      success: true,
      payment
    });
  } catch (error) {
    console.error('Get payment error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch payment',
      error: error.message
    });
  }
};

// Get user payments
export const getUserPayments = async (req, res) => {
  try {
    const { userId } = req.params;

    const payments = await Payment.find({ userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: payments.length,
      payments
    });
  } catch (error) {
    console.error('Get user payments error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch payments',
      error: error.message
    });
  }
};

// Update payment status
export const updatePaymentStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!['pending', 'completed', 'failed', 'refunded'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment status'
      });
    }

    const payment = await Payment.findOneAndUpdate(
      { orderId },
      { 
        'paymentDetails.status': status,
        updatedAt: new Date()
      },
      { new: true }
    );

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Payment status updated',
      payment
    });
  } catch (error) {
    console.error('Update payment status error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update payment status',
      error: error.message
    });
  }
};

// Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    if (!['confirmed', 'preparing', 'on-the-way', 'delivered', 'cancelled'].includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status'
      });
    }

    const payment = await Payment.findOneAndUpdate(
      { orderId },
      { 
        orderStatus,
        updatedAt: new Date()
      },
      { new: true }
    );

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Order status updated',
      payment
    });
  } catch (error) {
    console.error('Update order status error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update order status',
      error: error.message
    });
  }
};

// Get all payments (admin)
export const getAllPayments = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const payments = await Payment.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Payment.countDocuments();

    return res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      payments
    });
  } catch (error) {
    console.error('Get all payments error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch payments',
      error: error.message
    });
  }
};

// Get payment statistics
export const getPaymentStats = async (req, res) => {
  try {
    const totalRevenue = await Payment.aggregate([
      { $match: { 'paymentDetails.status': 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount.total' } } }
    ]);

    const totalOrders = await Payment.countDocuments();
    const completedOrders = await Payment.countDocuments({ 'paymentDetails.status': 'completed' });
    const failedOrders = await Payment.countDocuments({ 'paymentDetails.status': 'failed' });

    const paymentMethods = await Payment.aggregate([
      { $group: { _id: '$paymentDetails.method', count: { $sum: 1 } } }
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalRevenue: totalRevenue[0]?.total || 0,
        totalOrders,
        completedOrders,
        failedOrders,
        paymentMethods
      }
    });
  } catch (error) {
    console.error('Get payment stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
      error: error.message
    });
  }
};
