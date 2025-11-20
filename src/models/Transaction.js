const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  transactionId: {
    type: String,
    unique: true,
    required: true,
  },
  agentId: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['buy', 'sell'],
    required: true,
  },
  accountUsername: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  profit: {
    type: Number,
    default: 0,
  },
  customerName: {
    type: String,
  },
  customerContact: {
    type: String,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'completed', 'failed'],
    default: 'pending',
  },
  approvedBy: {
    type: String,
    default: null,
  },
  screenshot: {
    type: String,
    default: null,
  },
  notes: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  completedAt: {
    type: Date,
    default: null,
  },
});

module.exports = mongoose.model('Transaction', transactionSchema);
