const express = require('express');
const router = express.Router();
const faqController = require('../../controllers/webDataControllers/faqController');

// Create a new FAQ
router.post('/faqs', faqController.createFAQ);

// Get all FAQs
router.get('/faqs', faqController.getAllFAQs);

// Get a specific FAQ by ID
router.get('/faqs/:id', faqController.getFAQById);

// Update a specific FAQ by ID
router.put('/faqs/:id', faqController.updateFAQById);

// Delete a specific FAQ by ID
router.delete('/faqs/:id', faqController.deleteFAQById);

module.exports = router;
