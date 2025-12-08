const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    title:{ type: String, required: true },
    author: { type: String },
    status: {}
})