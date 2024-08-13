const express = require('express');
const router = express.Router();
const footerDataController = require('../../controllers/webDataControllers/footerController');

// Create a new footer data entry
router.post('/footer-data', footerDataController.createFooterData);

// Get all footer data entries
router.get('/footer-data', footerDataController.getAllFooterData);

// Get a single footer data entry by ID
router.get('/footer-data/:id', footerDataController.getFooterDataById);

// Update a footer data entry by ID
router.put('/footer-data/:id', footerDataController.updateFooterData);

// Delete a footer data entry by ID
router.delete('/footer-data/:id', footerDataController.deleteFooterData);

module.exports = router;
