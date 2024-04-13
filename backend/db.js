const MongoClient = require('mongodb').MongoClient;
const url = 'mongodb+srv://b2000382:abc123gfh@cluster0.mzy0qdi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'; // Replace with your MongoDB connection URL
const dbName = 'myDatabase'; // Replace with your database name

let db;

const connectToDatabase = async () => {
  try {
    const client = await MongoClient.connect(url, { useUnifiedTopology: true });
    console.log('Connected to MongoDB');
    db = client.db(dbName);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
};

module.exports = {
  connectToDatabase,
  getDb: () => db,
};