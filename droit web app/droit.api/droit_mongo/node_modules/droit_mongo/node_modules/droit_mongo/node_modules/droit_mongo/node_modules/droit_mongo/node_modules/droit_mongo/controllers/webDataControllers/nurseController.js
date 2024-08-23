import NURSE from '../../modles/webData/nurseDataModel.js';

// Create a new nurse
export async function createNurse(req, res) {
    try {
        const newNurse = new NURSE(req.body);
        const savedNurse = await newNurse.save();
        res.status(201).json(savedNurse);
    } catch (error) {
        res.status(500).json({ message: 'Error creating nurse', error });
    }
}

// Get all nurses
export async function getAllNurses(req, res) {
    try {
        const nurses = await NURSE.find();
        res.status(200).json(nurses);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching nurses', error });
    }
}

// Get a specific nurse by ID
export async function getNurseById(req, res) {
    try {
        const nurse = await NURSE.findById(req.params.id);
        if (!nurse) {
            return res.status(404).json({ message: 'Nurse not found' });
        }
        res.status(200).json(nurse);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching nurse', error });
    }
}

// Update a specific nurse by ID
export async function updateNurseById(req, res) {
    try {
        const updatedNurse = await NURSE.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedNurse) {
            return res.status(404).json({ message: 'Nurse not found' });
        }
        res.status(200).json(updatedNurse);
    } catch (error) {
        res.status(500).json({ message: 'Error updating nurse', error });
    }
}

// Delete a specific nurse by ID
export async function deleteNurseById(req, res) {
    try {
        const deletedNurse = await NURSE.findByIdAndDelete(req.params.id);
        if (!deletedNurse) {
            return res.status(404).json({ message: 'Nurse not found' });
        }
        res.status(200).json({ message: 'Nurse deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting nurse', error });
    }
}
