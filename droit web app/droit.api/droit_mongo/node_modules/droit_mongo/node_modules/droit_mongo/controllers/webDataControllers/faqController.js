import FAQ from '../../modles/webData/faqDataModel.js';

// Create a new FAQ
export async function createFAQ(req, res) {
    try {
        const newFAQ = new FAQ(req.body);
        const savedFAQ = await newFAQ.save();
        res.status(201).json(savedFAQ);
    } catch (error) {
        res.status(500).json({ message: 'Error creating FAQ', error });
    }
}

// Get all FAQs
export async function getAllFAQs(req, res) {
    try {
        const faqs = await FAQ.find();
        res.status(200).json(faqs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching FAQs', error });
    }
}

// Get a specific FAQ by ID
export async function getFAQById(req, res) {
    try {
        const faq = await FAQ.findById(req.params.id);
        if (!faq) {
            return res.status(404).json({ message: 'FAQ not found' });
        }
        res.status(200).json(faq);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching FAQ', error });
    }
}

// Update a specific FAQ by ID
export async function updateFAQById(req, res) {
    try {
        const updatedFAQ = await FAQ.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedFAQ) {
            return res.status(404).json({ message: 'FAQ not found' });
        }
        res.status(200).json(updatedFAQ);
    } catch (error) {
        res.status(500).json({ message: 'Error updating FAQ', error });
    }
}

// Delete a specific FAQ by ID
export async function deleteFAQById(req, res) {
    try {
        const deletedFAQ = await FAQ.findByIdAndDelete(req.params.id);
        if (!deletedFAQ) {
            return res.status(404).json({ message: 'FAQ not found' });
        }
        res.status(200).json({ message: 'FAQ deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting FAQ', error });
    }
}
