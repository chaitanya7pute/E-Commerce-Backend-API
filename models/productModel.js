import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a product name'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please provide a product description']
    },
    price: {
        type: Number,
        required: [true, 'Please provide a product price'],
        min: [0, 'Price cannot be a negative value']
    },
    category: {
        type: String,
        required: [true, 'Please specify a product category'],
        index: true
    },
    stock: {
        type: Number,
        required: [true, 'Please specify available stock counts'],
        default: 0
    }
}, {
    timestamps: true 
});

const Product = mongoose.model('Product', productSchema);
export default Product;