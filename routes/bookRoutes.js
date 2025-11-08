const express = require('express');

const router = express.Router();

const Book = require('../models/Book');

// Get all books
router.get('/', async (req, res) => {
    try {
        const books = await Book.find();

        res.json(books);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
})

// get one book
router.get('/:id', async (req, res) => { 
    try {
        const book = await Book.findById(req.params.id);
        if(!book) return res.status(404).json({ message: 'Book not found' });
        
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: err.message });
    }
})

// add a book
router.post('/', async (req, res) => {
    const { title, author, year } = req.body;
    const book = new Book({ title, author, year });
    const savedBook = await book.save();

    res.status(201).json(savedBook);
})

// update a book
router.put('/:id', async (req, res) => {
    try {
        const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if(!updated) return res.status(404).json({ message: 'Book not found' });
        
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: err.message });
    }
})

// delete a book
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Book.findByIdAndDelete(req.params.id);

        if(!deleted) return res.status(404).json({ message: 'Book not found' });
        
        res.json(deleted);
    } catch (error) {
        res.status(500).json({ message: err.message });
    }
})

module.exports = router;
