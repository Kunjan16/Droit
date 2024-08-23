import SpecializationModel from '../../modles/webData/SpecializationPageData.js';

// Create a new specialization
export async function createSpecialization(req, res) {
    try {
        const newSpecialization = new SpecializationModel(req.body);
        await newSpecialization.save();
        res.status(201).json({ message: 'Specialization created successfully', data: newSpecialization });
    } catch (error) {
        res.status(500).json({ message: 'Error creating specialization', error: error.message });
    }
}

// Get all specializations
export async function getAllSpecializations(req, res) {
    try {
        const specializations = await SpecializationModel.find();
        res.status(200).json({ data: specializations });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching specializations', error: error.message });
    }
}

// Get a single specialization by ID
export async function getSpecializationById(req, res) {
    try {
        const specialization = await SpecializationModel.findById(req.params.id);
        if (!specialization) {
            return res.status(200).json({status:false, message: 'Specialization not found' });
        }
        res.status(200).json({status:true,message: 'Data Found', data: specialization });
    } catch (error) {
        res.status(500).json({status: false, message: 'Error fetching specialization', error: error.message });
    }
}

// Update a specialization by ID
export async function updateSpecialization(req, res) {
    try {
        const updatedSpecialization = await SpecializationModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedSpecialization) {
            return res.status(200).json({status:false, message: 'Specialization not found' });
        }
        res.status(200).json({status:true, message: 'Specialization updated successfully', data: updatedSpecialization });
    } catch (error) {
        res.status(500).json({status:false, message: 'Error updating specialization', error: error.message });
    }
}

// Delete a specialization by ID
export async function deleteSpecialization(req, res) {
    try {
        const deletedSpecialization = await SpecializationModel.findByIdAndDelete(req.params.id);
        if (!deletedSpecialization) {
            return res.status(200).json({status:false, message: 'Specialization not found' });
        }
        res.status(200).json({status:true, message: 'Specialization deleted successfully' });
    } catch (error) {
        res.status(500).json({status: false, message: 'Error deleting specialization', error: error.message });
    }
}
