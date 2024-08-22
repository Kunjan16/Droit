import { Router } from 'express';
const router = Router();
import { createSpecialization, getAllSpecializations, getSpecializationById, updateSpecialization, deleteSpecialization } from '../../controllers/webDataControllers/specializationController.js';

// Create a new specialization
router.post('/specializations', createSpecialization);

// Get all specializations
router.get('/specializations', getAllSpecializations);

// Get a single specialization by ID
router.get('/specializations/:id', getSpecializationById);

// Update a specialization by ID
router.put('/specializations/:id', updateSpecialization);

// Delete a specialization by ID
router.delete('/specializations/:id', deleteSpecialization);

export default router;
