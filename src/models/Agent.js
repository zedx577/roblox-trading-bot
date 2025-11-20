const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema({
  agentId: {
    type: String,
    unique: true,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  balance: {
    type: Number,
    default: 0,
  },
  totalProfit: {
    type: Number,
    default: 0,
  },
  totalTransactions: {
    type: Number,
    default: 0,
  },
  successRate: {
    type: Number,
    default: 0,
  },
  minPrice: {
    type: Number,
    default: 10,
  },
  maxPrice: {
    type: Number,
    default: 1000,
  },
  profitMargin: {
    type: Number,
    default: 0.15, // 15%
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'paused'],
    default: 'active',
  },
  lastActivity: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Agent', agentSchema);
