const express = require('express');
const router = express.Router();
const articlesController = require('../../controllers/webDataControllers/articlesController');

// Create a new article entry
router.post('/articles', articlesController.createArticle);

// Get all article entries
router.get('/articles', articlesController.getAllArticles);

// Get an article entry by ID
router.get('/articles/:id', articlesController.getArticleById);

// Update an article entry by ID
router.put('/articles/:id', articlesController.updateArticleById);

// Delete an article entry by ID
router.delete('/articles/:id', articlesController.deleteArticleById);

module.exports = router;
