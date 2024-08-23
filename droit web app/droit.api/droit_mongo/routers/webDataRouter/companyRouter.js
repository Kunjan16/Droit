import { Router } from 'express';
const router = Router();
import { createCompanyData, getAllCompanyData, getCompanyDataById, updateCompanyData, deleteCompanyData } from '../../controllers/webDataControllers/companyController.js';

// Create a new company data entry
router.post('/company-data', createCompanyData);

// Get all company data entries
router.get('/company-data', getAllCompanyData);

// Get a single company data entry by ID
router.get('/company-data/:id', getCompanyDataById);

// Update a company data entry by ID
router.put('/company-data/:id', updateCompanyData);

// Delete a company data entry by ID
router.delete('/company-data/:id', deleteCompanyData);

export default router;
