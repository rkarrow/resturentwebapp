import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/restaurantapp';
    
    const connectionOptions = {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    await mongoose.connect(mongoURI, connectionOptions);
    console.log('MongoDB Connected successfully');
    
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected');
    });
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED' || error.message.includes('querySrv')) {
      console.error('\n⚠️  DNS/Network Issue Detected:');
      console.error('Unable to resolve MongoDB Atlas SRV record. Try these solutions:');
      console.error('\n1. Check your internet connection');
      console.error('2. Change your DNS server (recommended: Google DNS 8.8.8.8)');
      console.error('   - Control Panel > Network Settings > Change adapter settings');
      console.error('   - Right-click your connection > Properties > IPv4 > Use custom DNS');
      console.error('3. Check MongoDB Atlas:');
      console.error('   - Cluster status in MongoDB Atlas dashboard');
      console.error('   - IP Access List (should include your IP or 0.0.0.0/0)');
      console.error('   - Network Access tab in MongoDB Atlas');
      console.error('4. Try using a standard connection string from MongoDB Atlas');
      console.error('   (instead of mongodb+srv:// use mongodb:// with specific server addresses)\n');
    }
    console.log('Server running without database connection');
  }
};

export default connectDB;