const Book = require('../models/Book');

exports.createBook = async (req, res) => {
    try{ 
        const book = await Book.create(req.body)
    }
}