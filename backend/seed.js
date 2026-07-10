const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./model/User');
const Product = require('./model/Product');
const Order = require('./model/Order');

dotenv.config();

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: bcrypt.hashSync('Admin@123', 10),
    role: 'admin',
    verified: true,
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: bcrypt.hashSync('user1234', 10),
    role: 'user',
    verified: true,
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: bcrypt.hashSync('user5678', 10),
    role: 'user',
    verified: false,
  },
];

const products = [
  {
    name: 'Wireless Headphones',
    description: 'Noise-cancelling over-ear headphones with long battery life.',
    price: 2999,
    category: 'Electronics',
    stock: 45,
    imageUrl: 'https://via.placeholder.com/300?text=Headphones',
  },
  {
    name: 'Smart Watch',
    description: 'Fitness smartwatch with heart rate monitor and GPS.',
    price: 4499,
    category: 'Wearables',
    stock: 30,
    imageUrl: 'https://via.placeholder.com/300?text=Smart+Watch',
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes with breathable mesh upper.',
    price: 2499,
    category: 'Footwear',
    stock: 60,
    imageUrl: 'https://via.placeholder.com/300?text=Running+Shoes',
  },
  {
    name: 'Leather Wallet',
    description: 'Premium genuine leather wallet with RFID protection.',
    price: 999,
    category: 'Accessories',
    stock: 80,
    imageUrl: 'https://via.placeholder.com/300?text=Leather+Wallet',
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with rich bass and 12-hour playtime.',
    price: 1999,
    category: 'Audio',
    stock: 55,
    imageUrl: 'https://via.placeholder.com/300?text=Bluetooth+Speaker',
  },
];

const importData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.insertMany(users);
    const createdProducts = await Product.insertMany(products);

    const sampleOrder = {
      user: createdUsers[1]._id,
      items: [
        {
          product: createdProducts[0]._id,
          qty: 1,
          price: createdProducts[0].price,
        },
        {
          product: createdProducts[2]._id,
          qty: 1,
          price: createdProducts[2].price,
        },
      ],
      totalPrice: createdProducts[0].price + createdProducts[2].price,
      address: {
        fullName: 'John Doe',
        street: '123 Market Street',
        city: 'Mumbai',
        postalCode: '400001',
        country: 'India',
      },
      paymentID: 'PAYMENT123456',
      status: 'pending',
    };

    await Order.create(sampleOrder);

    console.log('Data seeded successfully ✅');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

importData();
