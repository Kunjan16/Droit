import { Router } from 'express';
const router = Router();
import { createFAQ, getAllFAQs, getFAQById, updateFAQById, deleteFAQById } from '../../controllers/webDataControllers/faqController.js';

// Create a new FAQ
router.post('/faqs', createFAQ);

// Get all FAQs
router.get('/faqs', getAllFAQs);

// Get a specific FAQ by ID
router.get('/faqs/:id', getFAQById);

// Update a specific FAQ by ID
router.put('/faqs/:id', updateFAQById);

// Delete a specific FAQ by ID
router.delete('/faqs/:id', deleteFAQById);

export default router;
