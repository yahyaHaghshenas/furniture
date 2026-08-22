const express = require('express');
const cors = require('cors');
const { connectToDatabase } = require('./db');
const productRoutes = require('./routes/products');
const categoryRoutes = require('./routes/categories');
const orderRoutes = require('./routes/orders');
const authRoutes = require('./routes/auth');
const favoriteRoutes = require('./routes/favorites');

const app = express();
const port = 3000; // Choose a suitable port number

// Connect to MongoDB
connectToDatabase();

app.use(cors({
  origin: 'http://localhost:4200' // Replace with your Angular app's URL
}));

// Middleware
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/favorites', favoriteRoutes);

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});