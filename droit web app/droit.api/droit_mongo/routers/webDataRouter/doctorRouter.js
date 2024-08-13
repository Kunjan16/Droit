const express = require('express');
const router = express.Router();
const doctorController = require('../../controllers/webDataControllers/doctorController');

// Create a new doctor
router.post('/doctors', doctorController.createDoctor);

// Get all doctors
router.get('/doctors', doctorController.getAllDoctors);

// Get a specific doctor by ID
router.get('/doctors/:id', doctorController.getDoctorById);

// Update a specific doctor by ID
router.put('/doctors/:id', doctorController.updateDoctorById);

// Delete a specific doctor by ID
router.delete('/doctors/:id', doctorController.deleteDoctorById);

module.exports = router;
