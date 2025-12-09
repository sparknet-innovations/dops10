const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

/**
 * @route POST /api/orders/
 * @desc Create a new customer order
 * @access Public (In a real app, this might be protected)
 */
router.post('/', async (req, res) => {
  try {
    const { items, customer, total } = req.body;

    // Basic validation
    if (!items || !customer || !total) {
      return res.status(400).json({ message: 'Missing required order fields: items, customer, or total.' });
    }
    
    // Create the new order instance
    const order = new Order({
      items,
      customer,
      total,
    });

    // Save the order to the database
    const savedOrder = await order.save();

    // Crucial: Respond with the complete saved order (including the MongoDB _id)
    res.status(201).json(savedOrder);
  } catch (err) {
    console.error('Error placing order:', err.message);
    res.status(500).json({ message: 'Failed to place order', error: err.message });
  }
});

/**
 * @route GET /api/orders/
 * @desc Fetch all orders (for debugging/history)
 * @access Public
 */
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }); // Get latest orders first
    res.status(200).json(orders);
  } catch (err) {
    console.error('Error fetching orders:', err.message);
    res.status(500).json({ message: 'Failed to fetch orders', error: err.message });
  }
});

module.exports = router;