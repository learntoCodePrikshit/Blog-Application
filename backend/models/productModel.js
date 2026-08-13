const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    brand: {
        type: String,
        trim: true
    },

    stock: {
        type: Number,
        default: 0,
        min: 0
    },

    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    }
})

const productModel = mongoose.model("Product", productSchema);

module.exports = productModel;