const express = require('express');
const router = express.Router();
const nurseController = require('../../controllers/webDataControllers/nurseController');

// Create a new nurse
router.post('/nurses', nurseController.createNurse);

// Get all nurses
router.get('/nurses', nurseController.getAllNurses);

// Get a specific nurse by ID
router.get('/nurses/:id', nurseController.getNurseById);

// Update a specific nurse by ID
router.put('/nurses/:id', nurseController.updateNurseById);

// Delete a specific nurse by ID
router.delete('/nurses/:id', nurseController.deleteNurseById);

module.exports = router;
