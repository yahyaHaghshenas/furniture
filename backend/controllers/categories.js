const { getDb } = require('../db');
const { ObjectId } = require('mongodb');

// Get all categories
const getAllCategories = async (req, res) => {
  try {
    const db = getDb();
    const categories = await db.collection('categories').find().toArray();
    res.json(categories);
  } catch (error) {
    console.error('Error getting categories:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Get a single category by ID
const getCategoryById = async (req, res) => {
  try {
    const db = getDb();
    const categoryId = req.params.id;
    const category = await db.collection('categories').findOne({ _id: new ObjectId(categoryId) });
    if (category) {
      res.json(category);
    } else {
      res.status(404).json({ error: 'Category not found' });
    }
  } catch (error) {
    console.error('Error getting category:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Create a new category
const createCategory = async (req, res) => {
  try {
    const db = getDb();
    const category = req.body;
    const result = await db.collection('categories').insertOne(category);
    res.status(201).json({ _id: result.insertedId, ...category });
  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Update a category
const updateCategory = async (req, res) => {
  try {
    const db = getDb();
    const categoryId = req.params.id;
    const updatedCategory = req.body;
    const result = await db.collection('categories').updateOne(
      { _id: new ObjectId(categoryId) },
      { $set: updatedCategory }
    );
    if (result.modifiedCount > 0) {
      res.json({ message: 'Category updated successfully' });
    } else {
      res.status(404).json({ error: 'Category not found' });
    }
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Delete a category
const deleteCategory = async (req, res) => {
  try {
    const db = getDb();
    const categoryId = req.params.id;
    const result = await db.collection('categories').deleteOne({ _id: new ObjectId(categoryId) });
    if (result.deletedCount > 0) {
      res.json({ message: 'Category deleted successfully' });
    } else {
      res.status(404).json({ error: 'Category not found' });
    }
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};