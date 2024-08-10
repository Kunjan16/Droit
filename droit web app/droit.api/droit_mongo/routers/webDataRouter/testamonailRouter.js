const express = require('express');
const router = express.Router();
const testimonialsController = require('../../controllers/webDataControllers/testamonailsController');

// Create a new testimonial
router.post('/testimonials', testimonialsController.createTestimonial);

// Get all testimonials
router.get('/testimonials', testimonialsController.getAllTestimonials);

// Get a testimonial by ID
router.get('/testimonials/:id', testimonialsController.getTestimonialById);

// Update a testimonial by ID
router.put('/testimonials/:id', testimonialsController.updateTestimonialById);

// Delete a testimonial by ID
router.delete('/testimonials/:id', testimonialsController.deleteTestimonialById);

module.exports = router;
