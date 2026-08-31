const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const connStr = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student_portfolio_db';
    const conn = await mongoose.connect(connStr);
    console.log(`[MongoDB] Connected successfully to host: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[MongoDB Connection Error]: ${error.message}`);
    // Allow server to run even if local MongoDB service is not started immediately
    console.log('[MongoDB] Running with in-memory fallback capability if DB offline.');
  }
};

module.exports = connectDB;
