import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';

// Initialization
dotenv.config();
connectDB();

const app = express();

// Global Middlewares
app.use(cors()); // Enables interaction from any UI application client
app.use(express.json()); // Parses incoming JSON raw requests

// Basic Healthcheck API route
app.get('/', (req, res) => {
    res.json({ success: true, message: "E-Commerce Backend API is running smoothly in production level." });
});

// API Routes Mounting
app.use('/api/products', productRoutes);

// Catch-All 404 Route handler
app.use((req, res, next) => {
    res.status(404).json({ success: false, message: "Requested operational endpoint does not exist." });
});

// Global Centralized Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Runtime Interruption Exception"
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Production Server running seamlessly on port ${PORT}`);
});