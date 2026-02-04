import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  items: [{
    id: Number,
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  customer: {
    name: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    postalCode: String
  },
  paymentDetails: {
    method: {
      type: String,
      enum: ['card', 'wallet', 'cash'],
      required: true
    },
    cardName: String,
    cardLastFour: String,
    cardBrand: String,
    transactionId: String,
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending'
    }
  },
  amount: {
    subtotal: Number,
    tax: Number,
    delivery: Number,
    total: Number
  },
  deliveryInfo: {
    time: String,
    specialInstructions: String,
    estimatedDelivery: Date
  },
  orderStatus: {
    type: String,
    enum: ['confirmed', 'preparing', 'on-the-way', 'delivered', 'cancelled'],
    default: 'confirmed'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

export default mongoose.model('Payment', paymentSchema);
