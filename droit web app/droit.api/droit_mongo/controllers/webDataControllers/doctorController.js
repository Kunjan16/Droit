const DOCTOR = require('../../modles/webData/doctorModel');

// Create a new doctor
exports.createDoctor = async (req, res) => {
    try {
        const newDoctor = new DOCTOR(req.body);
        const savedDoctor = await newDoctor.save();
        res.status(201).json(savedDoctor);
    } catch (error) {
        res.status(500).json({ message: 'Error creating doctor', error });
    }
};

// Get all doctors
exports.getAllDoctors = async (req, res) => {
    try {
        const doctors = await DOCTOR.find();
        res.status(200).json(doctors);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching doctors', error });
    }
};

// Get a specific doctor by ID
exports.getDoctorById = async (req, res) => {
    try {
        const doctor = await DOCTOR.findById(req.params.id);
        if (!doctor) {
            return res.status(404).json({ message: 'Doctor not found' });
        }
        res.status(200).json(doctor);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching doctor', error });
    }
};

// Update a specific doctor by ID
exports.updateDoctorById = async (req, res) => {
    try {
        const updatedDoctor = await DOCTOR.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedDoctor) {
            return res.status(404).json({ message: 'Doctor not found' });
        }
        res.status(200).json(updatedDoctor);
    } catch (error) {
        res.status(500).json({ message: 'Error updating doctor', error });
    }
};

// Delete a specific doctor by ID
exports.deleteDoctorById = async (req, res) => {
    try {
        const deletedDoctor = await DOCTOR.findByIdAndDelete(req.params.id);
        if (!deletedDoctor) {
            return res.status(404).json({ message: 'Doctor not found' });
        }
        res.status(200).json({ message: 'Doctor deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting doctor', error });
    }
};
