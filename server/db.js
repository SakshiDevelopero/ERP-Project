const mongoose = require('mongoose');
require('dotenv').config();

// Connection string - connects to your local MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/college_erp';

const connectDB = async () => {
  try {
    console.log('Attempting to connect to MongoDB at:', MONGODB_URI);
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    // More detailed error logging
    if (error.name === 'MongoNetworkError') {
      console.error('Network error connecting to MongoDB. Make sure MongoDB is running.');
    }
    process.exit(1);
  }
};

module.exports = connectDB;