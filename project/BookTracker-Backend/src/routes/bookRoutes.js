const express = require('express');
const router = express.Router();
const controler = require('../controllers/bookController');

router.post('/', controller.createBook);
router.get('/', controller.getBooks);
