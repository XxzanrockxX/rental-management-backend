const mongoose = require('mongoose');
const config = require('./env');

let connectionPromise;

const connectDB = async () => {
  if (!config.mongoUri) {
    throw new Error('MONGODB_URI is not defined in environment variables.');
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (mongoose.connection.readyState === 0) {
    connectionPromise = null;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(config.mongoUri)
      .then(() => {
        process.stdout.write('MongoDB connected successfully.\n');
        return mongoose.connection;
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
};

module.exports = connectDB;
