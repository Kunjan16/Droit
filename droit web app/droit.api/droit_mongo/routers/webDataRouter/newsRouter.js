import { Router } from 'express';
const router = Router();
import { createNews, getAllNews, getNewsById, updateNewsById, deleteNewsById } from '../../controllers/webDataControllers/newsDataController.js';

// Create a new news entry
router.post('/news', createNews);

// Get all news entries
router.get('/news', getAllNews);

// Get a news entry by ID
router.get('/news/:id', getNewsById);

// Update a news entry by ID
router.put('/news/:id', updateNewsById);

// Delete a news entry by ID
router.delete('/news/:id', deleteNewsById);

export default router;
