import { Router } from 'express';
const router = Router();
import { createTestimonial, getAllTestimonials, getTestimonialById, updateTestimonialById, deleteTestimonialById } from '../../controllers/webDataControllers/testamonailsController.js';

// Create a new testimonial
router.post('/testimonials', createTestimonial);

// Get all testimonials
router.get('/testimonials', getAllTestimonials);

// Get a testimonial by ID
router.get('/testimonials/:id', getTestimonialById);

// Update a testimonial by ID
router.put('/testimonials/:id', updateTestimonialById);

// Delete a testimonial by ID
router.delete('/testimonials/:id', deleteTestimonialById);

export default router;
