const express = require('express');
const router = express.Router();
const reviewController = require('../../controllers/webDataControllers/reviewController');

// Create a new review
router.post('/reviews', reviewController.createReview);

// Get all reviews
router.get('/reviews', reviewController.getAllReviews);

// Get a specific review by ID
router.get('/reviews/:id', reviewController.getReviewById);

// Update a specific review by ID
router.put('/reviews/:id', reviewController.updateReviewById);

// Delete a specific review by ID
router.delete('/reviews/:id', reviewController.deleteReviewById);

module.exports = router;
