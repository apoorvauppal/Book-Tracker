const Book = require('../models/Book');

exports.createBook = async (req, res) => {
    try{ 
        console.log("CREATE BOOK BODY:", req.body);
        const book = await Book.create(req.body);
        res.status(201).json(book);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create book' });
    }
};

exports.getBooks = async (req, res) => {
    try { 
        const filter = {};
        if (req.query.status) filter.status = req.query.status;
        const books = (await Book.find(filter)).sort({ createdAt: -1});
        res.json(books);
    } catch (err) {
        console.error("GET BOOKS ERROR:", err);
        res.status(500).json({ error: 'Failed to fetch books'});
    }
};

exports.getBookById = async (req,res) => {
    try { 
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({ error: 'Book not found'});
        res.json(book);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch book' });
    }
};

exports.updateBook = async (req, res) => {
    try { 
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true});
        if (!book) return res.status(404).json({ error: 'Book not found'});
        res.json(book);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update book'});
    }
};

exports.deleteBook = async (req, res) => {
    try { 
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) return res.status(404).json({ error: 'Book not found' });
        res.json({ message: 'Book deleted' }); 
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete book' });
    }
};

