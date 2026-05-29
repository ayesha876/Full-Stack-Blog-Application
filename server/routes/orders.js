const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const apiKeyAuth = require('../middleware/apiKeyAuth');

router.post('/', async (req, res) => {
  const { leadEmail, productName, price, upsellAccepted } = req.body;

  if (!leadEmail) {
    return res.status(400).json({ success: false, error: 'leadEmail is required.' });
  }

  const orderId = 'ORD-' + Date.now().toString(36).toUpperCase();

  const order = await Order.create({
    leadEmail,
    productName: productName || 'ConvertKit Pro',
    price: price || 97,
    upsellAccepted: !!upsellAccepted,
    orderId,
  });

  res.status(201).json({ success: true, orderId: order.orderId });
});

router.get('/', apiKeyAuth, async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

module.exports = router;
