const express = require('express');
const router = express.Router();
const controler = require('../controllers/bookController');

router.post('/', controller.createBook);
router.get('/', controller.getBooks);
router.get('/', controller.getBookById);
router.put('/:id', controller.updateBook);
router.delete('/:id', controller.deleteBook);

module.exports = router;