import Product from '../models/productModel.js';

// @desc    Get all products or filter by category
// @route   GET /api/products
export const getProducts = async (req, res, next) => {
    try {
        const { category } = req.query;
        const filter = category ? { category: { $regex: category, $options: 'i' } } : {};
        
        const products = await Product.find(filter);
        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (error) {
        next(error);
    }
};

// @desc    Get a specific single product
// @route   GET /api/products/:id
export const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Resource not found with this ID' });
        }
        res.status(200).json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};

// @desc    Create a new product entry
// @route   POST /api/products
export const createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, data: product });
    } catch (error) {
        next(error); 
    }
};

// @desc    Update structural details of a product
// @route   PUT /api/products/:id
export const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!product) {
            return res.status(404).json({ success: false, message: 'Resource not found with this ID' });
        }
        res.status(200).json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};

// @desc    Remove product entirely from database
// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Resource not found with this ID' });
        }
        res.status(200).json({ success: true, message: 'Product record successfully deleted' });
    } catch (error) {
        next(error);
    }
};