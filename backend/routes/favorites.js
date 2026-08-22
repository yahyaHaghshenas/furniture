const express = require('express');
const router = express.Router();
const favoritesController = require('../controllers/favorites');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.get('/', favoritesController.getFavorites);
router.post('/:productId', favoritesController.addFavorite);
router.delete('/:productId', favoritesController.removeFavorite);

module.exports = router;
