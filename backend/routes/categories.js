const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categories');
const { authenticate, requireAdmin } = require('../middleware/auth');

// Get all categories
router.get('/', categoryController.getAllCategories);

// Get a single category by ID
router.get('/:id', categoryController.getCategoryById);

// Create a new category
router.post('/', authenticate, requireAdmin, categoryController.createCategory);

// Update a category
router.put('/:id', authenticate, requireAdmin, categoryController.updateCategory);

// Delete a category
router.delete('/:id', authenticate, requireAdmin, categoryController.deleteCategory);

module.exports = router;
