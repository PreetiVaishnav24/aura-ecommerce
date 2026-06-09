require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');

const products = [
  { name: 'Aura Wireless Headphones', price: 129.99, category: 'Audio',
    description: 'Premium over-ear headphones with active noise cancellation, 40-hour battery life and plush memory-foam earcups.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800' },
  { name: 'Smart Fitness Watch', price: 199.00, category: 'Wearables',
    description: 'Track heart rate, sleep, GPS workouts and notifications. 7-day battery, water-resistant to 50m.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800' },
  { name: 'Minimalist Leather Backpack', price: 89.50, category: 'Bags',
    description: 'Full-grain leather backpack with padded laptop sleeve. Timeless design that ages beautifully.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800' },
  { name: 'Ceramic Pour-Over Coffee Set', price: 54.00, category: 'Kitchen',
    description: 'Hand-thrown ceramic dripper, server and two cups. Brew café-quality coffee at home.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800' },
  { name: 'Linen Throw Blanket', price: 75.00, category: 'Home',
    description: 'Stonewashed European linen, breathable and softer with every wash. 130×170 cm.',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800' },
  { name: 'Wireless Charging Pad', price: 39.99, category: 'Tech',
    description: '15W fast wireless charging with anti-slip silicone surface and LED indicator.',
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800' },
  { name: 'Aromatherapy Diffuser', price: 45.00, category: 'Home',
    description: 'Ultrasonic essential oil diffuser with 7 ambient LED colors. 300ml tank, 8-hour runtime.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800' },
  { name: 'Mechanical Keyboard 75%', price: 149.00, category: 'Tech',
    description: 'Hot-swappable mechanical keyboard with PBT keycaps, RGB backlight and gasket-mount design.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800' },
  { name: 'Bamboo Desk Organizer', price: 32.00, category: 'Office',
    description: 'Sustainable bamboo organizer with compartments for stationery, phone and notebook.',
    image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?w=800' },
  { name: 'Travel Hardshell Suitcase', price: 219.00, category: 'Bags',
    description: 'Polycarbonate cabin-size suitcase with 360° spinner wheels and TSA-approved lock.',
    image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=800' }
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`✅ Seeded ${products.length} products`);

  const email = 'demo@aura.com';
  if (!(await User.findOne({ email }))) {
    await User.create({ name: 'Demo User', email, password: 'demo1234' });
    console.log('✅ Demo user: demo@aura.com / demo1234');
  }
  await mongoose.disconnect();
})();
