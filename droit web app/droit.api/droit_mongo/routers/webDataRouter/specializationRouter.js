const express = require('express');
const router = express.Router();
const specializationController = require('../../controllers/webDataControllers/specializationController');

// Create a new specialization
router.post('/specializations', specializationController.createSpecialization);

// Get all specializations
router.get('/specializations', specializationController.getAllSpecializations);

// Get a single specialization by ID
router.get('/specializations/:id', specializationController.getSpecializationById);

// Update a specialization by ID
router.put('/specializations/:id', specializationController.updateSpecialization);

// Delete a specialization by ID
router.delete('/specializations/:id', specializationController.deleteSpecialization);

module.exports = router;
