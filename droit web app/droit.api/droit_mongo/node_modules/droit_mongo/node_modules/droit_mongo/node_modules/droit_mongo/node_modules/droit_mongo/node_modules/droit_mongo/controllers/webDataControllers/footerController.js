import FooterData from '../../modles/webData/FooterData.js';

// Create new footer data
export async function createFooterData(req, res) {
    try {
        const newFooterData = new FooterData(req.body);
        await newFooterData.save();
        res.status(201).json({ message: 'Footer data created successfully', data: newFooterData });
    } catch (error) {
        res.status(500).json({ message: 'Error creating footer data', error: error.message });
    }
}

// Get all footer data
export async function getAllFooterData(req, res) {
    try {
        const footerData = await FooterData.find();
        res.status(200).json({ data: footerData });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching footer data', error: error.message });
    }
}

// Get a single footer data entry by ID
export async function getFooterDataById(req, res) {
    try {
        const footerData = await FooterData.findById(req.params.id);
        if (!footerData) {
            return res.status(404).json({ message: 'Footer data not found' });
        }
        res.status(200).json({ data: footerData });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching footer data', error: error.message });
    }
}

// Update footer data by ID
export async function updateFooterData(req, res) {
    try {
        const updatedFooterData = await FooterData.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedFooterData) {
            return res.status(404).json({ message: 'Footer data not found' });
        }
        res.status(200).json({ message: 'Footer data updated successfully', data: updatedFooterData });
    } catch (error) {
        res.status(500).json({ message: 'Error updating footer data', error: error.message });
    }
}

// Delete footer data by ID
export async function deleteFooterData(req, res) {
    try {
        const deletedFooterData = await FooterData.findByIdAndDelete(req.params.id);
        if (!deletedFooterData) {
            return res.status(404).json({ message: 'Footer data not found' });
        }
        res.status(200).json({ message: 'Footer data deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting footer data', error: error.message });
    }
}
