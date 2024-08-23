import { Router } from 'express';
const router = Router();
import { createNurse, getAllNurses, getNurseById, updateNurseById, deleteNurseById } from '../../controllers/webDataControllers/nurseController.js';

// Create a new nurse
router.post('/nurses', createNurse);

// Get all nurses
router.get('/nurses', getAllNurses);

// Get a specific nurse by ID
router.get('/nurses/:id', getNurseById);

// Update a specific nurse by ID
router.put('/nurses/:id', updateNurseById);

// Delete a specific nurse by ID
router.delete('/nurses/:id', deleteNurseById);

export default router;
