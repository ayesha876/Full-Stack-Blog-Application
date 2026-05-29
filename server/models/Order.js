const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  leadEmail:      { type: String, required: true, trim: true, lowercase: true },
  productName:    { type: String, default: 'ConvertKit Pro' },
  price:          { type: Number, default: 97 },
  upsellAccepted: { type: Boolean, default: false },
  orderId:        { type: String, required: true, unique: true },
  createdAt:      { type: Date, default: Date.now },
});

module.exports = mongoose.model('Order', orderSchema);
