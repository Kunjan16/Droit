const express = require('express');
const router = express.Router();
const newsController = require('../../controllers/webDataControllers/newsDataController');

// Create a new news entry
router.post('/news', newsController.createNews);

// Get all news entries
router.get('/news', newsController.getAllNews);

// Get a news entry by ID
router.get('/news/:id', newsController.getNewsById);

// Update a news entry by ID
router.put('/news/:id', newsController.updateNewsById);

// Delete a news entry by ID
router.delete('/news/:id', newsController.deleteNewsById);

module.exports = router;
