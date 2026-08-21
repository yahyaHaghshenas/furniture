const { getDb } = require('../db');
const { ObjectId } = require('mongodb');

const VALID_METHODS = ['pickup', 'delivery'];
const VALID_WINDOWS = ['morning', 'afternoon', 'evening'];

// Get orders — admins see every order, customers see only their own
const getOrders = async (req, res) => {
  try {
    const db = getDb();
    const filter = req.user.role === 'admin' ? {} : { userId: new ObjectId(req.user.id) };
    const orders = await db.collection('orders').find(filter).sort({ createdAt: -1 }).toArray();
    res.json(orders);
  } catch (error) {
    console.error('Error getting orders:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Create a new order for the logged-in user
const createOrder = async (req, res) => {
  try {
    const fulfillment = req.body.fulfillment;
    if (!fulfillment || !VALID_METHODS.includes(fulfillment.method)) {
      return res.status(400).json({ error: 'fulfillment.method must be "pickup" or "delivery"' });
    }
    if (!VALID_WINDOWS.includes(fulfillment.timeWindow)) {
      return res.status(400).json({ error: 'fulfillment.timeWindow must be "morning", "afternoon", or "evening"' });
    }

    const db = getDb();
    const order = {
      userId: new ObjectId(req.user.id),
      items: req.body.items,
      total: Math.round(req.body.total * 100) / 100,
      currency: 'USD',
      paypal: req.body.paypal,
      fulfillment: {
        method: fulfillment.method,
        scheduledDate: fulfillment.scheduledDate,
        timeWindow: fulfillment.timeWindow,
        address: fulfillment.method === 'delivery' ? (fulfillment.address || null) : null,
        phone: fulfillment.method === 'delivery' ? (fulfillment.phone || null) : null,
        pickupLocation: fulfillment.method === 'pickup' ? (fulfillment.pickupLocation || null) : null,
        instructions: fulfillment.instructions || null,
      },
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
  getOrders,
  createOrder,
};
