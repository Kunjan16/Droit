import { Router } from 'express';
const router = Router();
import { createReview, getAllReviews, getReviewById, updateReviewById, deleteReviewById } from '../../controllers/webDataControllers/reviewController.js';

// Create a new review
router.post('/reviews', createReview);

// Get all reviews
router.get('/reviews', getAllReviews);

// Get a specific review by ID
router.get('/reviews/:id', getReviewById);

// Update a specific review by ID
router.put('/reviews/:id', updateReviewById);

// Delete a specific review by ID
router.delete('/reviews/:id', deleteReviewById);

export default router;
