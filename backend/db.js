require('dotenv').config();
const MongoClient = require('mongodb').MongoClient;

const url = process.env.MONGO_URI;
const dbName = process.env.MONGO_DB_NAME || 'myDatabase';

if (!url) {
  throw new Error('MONGO_URI is not set. Copy .env.example to .env and fill in your connection string.');
}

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
