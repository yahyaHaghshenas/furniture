const { getDb } = require('../db');
const { ObjectId } = require('mongodb');

const MAX_PHOTOS = 5;
const MAX_VIDEOS = 2;

const getReviews = async (req, res) => {
  try {
    const db = getDb();
    const reviews = await db.collection('reviews')
      .find({ productId: new ObjectId(req.params.productId) })
      .sort({ createdAt: -1 })
      .toArray();
    res.json(reviews);
  } catch (error) {
    console.error('Error getting reviews:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

const getSummaries = async (req, res) => {
  try {
    const idsParam = req.query.productIds;
    if (!idsParam) {
      return res.json([]);
    }
    const productIds = idsParam.split(',').filter(Boolean).map(id => new ObjectId(id));

    const db = getDb();
    const summaries = await db.collection('reviews').aggregate([
      { $match: { productId: { $in: productIds } } },
      { $group: { _id: '$productId', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]).toArray();

    res.json(summaries.map(s => ({ productId: s._id, avgRating: s.avgRating, count: s.count })));
  } catch (error) {
    console.error('Error getting review summaries:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

const upsertReview = async (req, res) => {
  try {
    const { rating, comment, photos, videos } = req.body;

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'rating must be an integer between 1 and 5' });
    }
    if (Array.isArray(photos) && photos.length > MAX_PHOTOS) {
      return res.status(400).json({ error: `A review can include at most ${MAX_PHOTOS} photos` });
    }
    if (Array.isArray(videos) && videos.length > MAX_VIDEOS) {
      return res.status(400).json({ error: `A review can include at most ${MAX_VIDEOS} videos` });
    }

    const db = getDb();
    const userId = new ObjectId(req.user.id);
    const productId = new ObjectId(req.params.productId);

    const user = await db.collection('users').findOne({ _id: userId }, { projection: { name: 1 } });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const now = new Date();
    await db.collection('reviews').updateOne(
      { productId, userId },
      {
        $set: {
          rating,
          comment: (comment || '').trim(),
          photos: Array.isArray(photos) ? photos : [],
          videos: Array.isArray(videos) ? videos : [],
          userName: user.name,
          updatedAt: now,
        },
        $setOnInsert: { productId, userId, createdAt: now },
      },
      { upsert: true }
    );

    const review = await db.collection('reviews').findOne({ productId, userId });
    res.json(review);
  } catch (error) {
    console.error('Error saving review:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

const deleteReview = async (req, res) => {
  try {
    const db = getDb();
    await db.collection('reviews').deleteOne({
      productId: new ObjectId(req.params.productId),
      userId: new ObjectId(req.user.id),
    });
    res.json({ message: 'Review deleted' });
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

module.exports = {
  getReviews,
  getSummaries,
  upsertReview,
  deleteReview,
};
