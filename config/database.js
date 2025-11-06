const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error('MONGO_URI environment variable is not defined');
    }

    console.log('🔌 Connecting to MongoDB...');

    const conn = await mongoose.connect(mongoURI, {
      // These options are for Azure Cosmos DB for MongoDB API
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
      maxPoolSize: 10, // Maintain up to 10 socket connections
      heartbeatFrequencyMS: 10000, // Send a ping to the server every 10 seconds
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);

    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️ MongoDB disconnected');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('🔄 MongoDB reconnected');
    });
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error.message);

    // For development, provide helpful error messages
    if (process.env.NODE_ENV === 'development') {
      console.log('💡 Development tips:');
      console.log('   - Make sure MongoDB is running locally, or');
      console.log(
        '   - Update MONGO_URI in .env file with your Azure Cosmos DB connection string'
      );
      console.log('   - For Azure Cosmos DB, the connection string format is:');
      console.log(
        '     mongodb://<account>:<password>@<account>.mongo.cosmos.azure.com:10255/<database>?ssl=true&replicaSet=globaldb'
      );
    }

    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.connection.close();
    console.log('📦 MongoDB connection closed');
  } catch (error) {
    console.error('❌ Error closing MongoDB connection:', error);
  }
};

module.exports = {
  connectDB,
  disconnectDB,
};
