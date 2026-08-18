const { getDb } = require('../db');

// Get all orders
const getAllOrders = async (req, res) => {
  try {
    const db = getDb();
    const orders = await db.collection('orders').find().sort({ createdAt: -1 }).toArray();
    res.json(orders);
  } catch (error) {
    console.error('Error getting orders:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Create a new order
const createOrder = async (req, res) => {
  try {
    const db = getDb();
    const order = {
      items: req.body.items,
      total: Math.round(req.body.total * 100) / 100,
      currency: 'USD',
      paypal: req.body.paypal,
      createdAt: new Date(),
    };
    const result = await db.collection('orders').insertOne(order);
    res.status(201).json({ _id: result.insertedId, ...order });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

module.exports = {
  getAllOrders,
  createOrder,
};
