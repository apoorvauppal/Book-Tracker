const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    title:{ type: String, required: true },
    author: { type: String },
    status: { type: String, enum: ['read', 'tbr', 'wishlist'], default: 'tbr'},
    rating: { type: Number, min: 1, max: 5},
    comment: { type: String},
    coverImage: { type: String}
}, { timestamps: true });

module.exports = mongoose.model('Book', BookSchema);