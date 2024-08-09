const express = require('express');
const router = express.Router();
const companyDataController = require('../../controllers/webDataControllers/companyController');

// Create a new company data entry
router.post('/company-data', companyDataController.createCompanyData);

// Get all company data entries
router.get('/company-data', companyDataController.getAllCompanyData);

// Get a single company data entry by ID
router.get('/company-data/:id', companyDataController.getCompanyDataById);

// Update a company data entry by ID
router.put('/company-data/:id', companyDataController.updateCompanyData);

// Delete a company data entry by ID
router.delete('/company-data/:id', companyDataController.deleteCompanyData);

module.exports = router;
