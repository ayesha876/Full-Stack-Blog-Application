const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');

router.post('/', async (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ success: false, error: 'name, email, and phone are required.' });
  }

  const lead = await Lead.create({ name, email, phone });
  res.status(201).json({ success: true, leadId: lead._id });
});

module.exports = router;
