const { getDb } = require('../db');
const { ObjectId } = require('mongodb');

const getFavorites = async (req, res) => {
  try {
    const db = getDb();
    const favorites = await db.collection('favorites')
      .find({ userId: new ObjectId(req.user.id) })
      .sort({ createdAt: -1 })
      .toArray();

    if (!favorites.length) {
      return res.json([]);
    }

    const productIds = favorites.map(f => f.productId);
    const products = await db.collection('products').find({ _id: { $in: productIds } }).toArray();
    const byId = new Map(products.map(p => [p._id.toString(), p]));
    const ordered = favorites.map(f => byId.get(f.productId.toString())).filter(Boolean);

    res.json(ordered);
  } catch (error) {
    console.error('Error getting favorites:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

const addFavorite = async (req, res) => {
  try {
    const db = getDb();
    const userId = new ObjectId(req.user.id);
    const productId = new ObjectId(req.params.productId);

    await db.collection('favorites').updateOne(
      { userId, productId },
      { $setOnInsert: { userId, productId, createdAt: new Date() } },
      { upsert: true }
    );

    res.status(201).json({ message: 'Added to favorites' });
  } catch (error) {
    console.error('Error adding favorite:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

const removeFavorite = async (req, res) => {
  try {
    const db = getDb();
    await db.collection('favorites').deleteOne({
      userId: new ObjectId(req.user.id),
      productId: new ObjectId(req.params.productId),
    });

    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    console.error('Error removing favorite:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

module.exports = {
  getFavorites,
  addFavorite,
  removeFavorite,
};
