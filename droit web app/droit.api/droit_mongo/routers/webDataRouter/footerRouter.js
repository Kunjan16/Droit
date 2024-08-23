import { Router } from 'express';
const router = Router();
import { createFooterData, getAllFooterData, getFooterDataById, updateFooterData, deleteFooterData } from '../../controllers/webDataControllers/footerController.js';

// Create a new footer data entry
router.post('/footer-data', createFooterData);

// Get all footer data entries
router.get('/footer-data', getAllFooterData);

// Get a single footer data entry by ID
router.get('/footer-data/:id', getFooterDataById);

// Update a footer data entry by ID
router.put('/footer-data/:id', updateFooterData);

// Delete a footer data entry by ID
router.delete('/footer-data/:id', deleteFooterData);

export default router;
