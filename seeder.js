import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/productModel.js';

dotenv.config();

const sampleProducts = [
    { name: "Gaming Laptop", description: "High performance 16GB RAM gaming machine", price: 74999, category: "Electronics", stock: 10 },
    { name: "Wireless Headphones", description: "Noise canceling over-ear Bluetooth headphones", price: 4999, category: "Audio", stock: 25 },
    { name: "Mechanical Keyboard", description: "RGB backlit tactile mechanical keyboard", price: 3299, category: "Electronics", stock: 15 },
    { name: "Running Shoes", description: "Lightweight breathable sports track shoes", price: 2499, category: "Footwear", stock: 40 }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        // Wipe old items clean to avoid duplications
        await Product.deleteMany();
        
        // Add fresh mock entries
        await Product.insertMany(sampleProducts);
        
        console.log('🏁 Sample Database Items Seeded Successfully!');
        process.exit();
    } catch (error) {
        console.error(`❌ Seeding failed: ${error}`);
        process.exit(1);
    }
};

seedData();