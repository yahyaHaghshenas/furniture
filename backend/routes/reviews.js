const express = require('express');
const router = express.Router();
const reviewsController = require('../controllers/reviews');
const { authenticate } = require('../middleware/auth');

router.get('/summary', reviewsController.getSummaries);
router.get('/:productId', reviewsController.getReviews);
router.put('/:productId', authenticate, reviewsController.upsertReview);
router.delete('/:productId', authenticate, reviewsController.deleteReview);

module.exports = router;
