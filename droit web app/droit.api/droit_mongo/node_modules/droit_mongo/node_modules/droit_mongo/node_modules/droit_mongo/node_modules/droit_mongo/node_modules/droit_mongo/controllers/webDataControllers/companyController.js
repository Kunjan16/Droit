import CompanyData from '../../modles/webData/companyDetailModel.js';

// Create new company data entry
export async function createCompanyData(req, res) {
    try {
        const newCompanyData = new CompanyData(req.body);
        await newCompanyData.save();
        res.status(201).json({ message: 'Company data created successfully', data: newCompanyData });
    } catch (error) {
        res.status(500).json({ message: 'Error creating company data', error: error.message });
    }
}

// Get all company data entries
export async function getAllCompanyData(req, res) {
    try {
        const companyData = await CompanyData.find();
        res.status(200).json({ data: companyData });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching company data', error: error.message });
    }
}

// Get a single company data entry by ID
export async function getCompanyDataById(req, res) {
    try {
        const companyData = await CompanyData.findById(req.params.id);
        if (!companyData) {
            return res.status(404).json({ message: 'Company data not found' });
        }
        res.status(200).json({ data: companyData });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching company data', error: error.message });
    }
}

// Update company data by ID
export async function updateCompanyData(req, res) {
    try {
        const updatedCompanyData = await CompanyData.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedCompanyData) {
            return res.status(404).json({ message: 'Company data not found' });
        }
        res.status(200).json({ message: 'Company data updated successfully', data: updatedCompanyData });
    } catch (error) {
        res.status(500).json({ message: 'Error updating company data', error: error.message });
    }
}

// Delete company data by ID
export async function deleteCompanyData(req, res) {
    try {
        const deletedCompanyData = await CompanyData.findByIdAndDelete(req.params.id);
        if (!deletedCompanyData) {
            return res.status(404).json({ message: 'Company data not found' });
        }
        res.status(200).json({ message: 'Company data deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting company data', error: error.message });
    }
}
