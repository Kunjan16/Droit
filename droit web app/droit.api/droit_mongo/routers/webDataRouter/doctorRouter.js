import { Router } from 'express';
const router = Router();
import { createDoctor, getAllDoctors, getDoctorById, updateDoctorById, deleteDoctorById } from '../../controllers/webDataControllers/doctorController.js';

// Create a new doctor
router.post('/doctors', createDoctor);

// Get all doctors
router.get('/doctors', getAllDoctors);

// Get a specific doctor by ID
router.get('/doctors/:id', getDoctorById);

// Update a specific doctor by ID
router.put('/doctors/:id', updateDoctorById);

// Delete a specific doctor by ID
router.delete('/doctors/:id', deleteDoctorById);

export default router;
