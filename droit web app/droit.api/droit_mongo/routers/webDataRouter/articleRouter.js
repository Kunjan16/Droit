import { Router } from 'express';
const router = Router();
import { createArticle, getAllArticles, getArticleById, updateArticleById, deleteArticleById } from '../../controllers/webDataControllers/articlesController.js';

// Create a new article entry
router.post('/articles', createArticle);

// Get all article entries
router.get('/articles', getAllArticles);

// Get an article entry by ID
router.get('/articles/:id', getArticleById);

// Update an article entry by ID
router.put('/articles/:id', updateArticleById);

// Delete an article entry by ID
router.delete('/articles/:id', deleteArticleById);

export default router;
