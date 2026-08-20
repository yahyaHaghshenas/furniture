const { getDb } = require('../db');
const { ObjectId } = require('mongodb');

// Get all products
const getAllProducts = async (req, res) => {
  try {
    const db = getDb();
    const filter = req.query.category ? { category: req.query.category } : {};
    const products = await db.collection('products').find(filter).toArray();
    res.json(products);
  } catch (error) {
    console.error('Error getting products:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Get a single product by ID
const getProductById = async (req, res) => {
  try {
    const db = getDb();
    const productId = req.params.id;
    const product = await db.collection('products').findOne({ _id: new ObjectId(productId) });
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (error) {
    console.error('Error getting product:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Create a new product
const createProduct = async (req, res) => {
  try {
    const db = getDb();
    const product = {
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      imageUrl: req.body.imageUrl,
      category: req.body.category
    };
    const result = await db.collection('products').insertOne(product);
    res.status(201).json({ _id: result.insertedId, ...product });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Update a product
const updateProduct = async (req, res) => {
  try {
    const db = getDb();
    const productId = req.params.id;
    const updatedProduct = {
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      imageUrl: req.body.imageUrl,
      category: req.body.category
    };
    const result = await db.collection('products').updateOne(
      { _id: new ObjectId(productId) },
      { $set: updatedProduct }
    );
    if (result.modifiedCount > 0) {
      res.json({ message: 'Product updated successfully' });
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

// Delete a product
const deleteProduct = async (req, res) => {
  try {
    const db = getDb();
    const productId = req.params.id;
    const result = await db.collection('products').deleteOne({ _id: new ObjectId(productId) });
    if (result.deletedCount > 0) {
      res.json({ message: 'Product deleted successfully' });
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'An error occurred' });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};