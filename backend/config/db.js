const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      family: 4  // ← IPv4 force
    });
    console.log('MongoDB Connected Successfully ✅');
  } catch (error) {
    console.error('MongoDB connection Failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;