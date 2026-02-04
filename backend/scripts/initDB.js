import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/restaurantapp';

const initDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB successfully!');

    // Get database
    const db = mongoose.connection.db;

    // Create collections if they don't exist
    const collections = ['users', 'restaurants', 'menuitems', 'orders'];
    
    for (const collectionName of collections) {
      try {
        await db.createCollection(collectionName);
        console.log(`✅ Collection '${collectionName}' created successfully`);
      } catch (error) {
        if (error.code === 48) {
          console.log(`ℹ️  Collection '${collectionName}' already exists`);
        } else {
          throw error;
        }
      }
    }

    // Create indexes
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    console.log('✅ Index created on users.email');

    await db.collection('restaurants').createIndex({ name: 1 });
    console.log('✅ Index created on restaurants.name');

    await db.collection('menuitems').createIndex({ restaurantId: 1 });
    console.log('✅ Index created on menuitems.restaurantId');

    await db.collection('orders').createIndex({ userId: 1 });
    console.log('✅ Index created on orders.userId');

    // Insert sample data
    console.log('\n📝 Inserting sample data...');

    // Sample restaurants
    const restaurantResult = await db.collection('restaurants').insertMany([
      {
        _id: new mongoose.Types.ObjectId(),
        name: 'Pizza Palace',
        description: 'Authentic Italian pizzas and pasta',
        image: 'pizza-palace.jpg',
        cuisine: 'Italian',
        rating: 4.5,
        address: '123 Main St',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        _id: new mongoose.Types.ObjectId(),
        name: 'Burger House',
        description: 'Delicious burgers and fries',
        image: 'burger-house.jpg',
        cuisine: 'American',
        rating: 4.3,
        address: '456 Oak Ave',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        _id: new mongoose.Types.ObjectId(),
        name: 'Sushi Haven',
        description: 'Fresh sushi and Japanese cuisine',
        image: 'sushi-haven.jpg',
        cuisine: 'Japanese',
        rating: 4.7,
        address: '789 Pine Rd',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], { ordered: false });

    console.log(`✅ ${restaurantResult.insertedCount} restaurants inserted`);

    // Sample menu items
    const restaurants = await db.collection('restaurants').find({}).toArray();
    if (restaurants.length > 0) {
      const pizzaPalaceId = restaurants[0]._id;
      const menuItemResult = await db.collection('menuitems').insertMany([
        {
          name: 'Margherita Pizza',
          description: 'Fresh tomatoes, mozzarella, and basil',
          price: 12.99,
          restaurantId: pizzaPalaceId,
          category: 'Pizza',
          image: 'margherita.jpg',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'Pepperoni Pizza',
          description: 'Classic pepperoni pizza',
          price: 13.99,
          restaurantId: pizzaPalaceId,
          category: 'Pizza',
          image: 'pepperoni.jpg',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ], { ordered: false });
      console.log(`✅ ${menuItemResult.insertedCount} menu items inserted`);
    }

    console.log('\n✅ Database initialization completed successfully!');
    console.log(`📊 Database: restaurantapp`);
    console.log(`📍 Collections created: ${collections.join(', ')}`);

  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n✅ MongoDB connection closed');
  }
};

initDB();
