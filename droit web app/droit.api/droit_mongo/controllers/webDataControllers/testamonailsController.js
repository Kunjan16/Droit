const TestamonialsData = require('../../modles/webData/testamonialsDataModel');

// Create a new testimonial
exports.createTestimonial = async (req, res) => {
    try {
        const newTestimonial = new TestamonialsData({
            data: req.body.data
        });
        const savedTestimonial = await newTestimonial.save();
        res.status(201).json(savedTestimonial);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all testimonials
exports.getAllTestimonials = async (req, res) => {
    try {
        const testimonials = await TestamonialsData.find();
        res.status(200).json(testimonials);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a testimonial by ID
exports.getTestimonialById = async (req, res) => {
    try {
        const testimonial = await TestamonialsData.findById(req.params.id);
        if (!testimonial) {
            return res.status(200).json({status: false, message: 'Testimonial not found' });
        }
        res.status(200).json({status: true,message: 'Data Found', data: testimonial});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a testimonial by ID
exports.updateTestimonialById = async (req, res) => {
    try {
        const updatedTestimonial = await TestamonialsData.findByIdAndUpdate(
            req.params.id,
            { data: req.body.data },
            { new: true, runValidators: true }
        );
        if (!updatedTestimonial) {
            return res.status(200).json({status:false, message: 'Testimonial not found' });
        }
        res.status(200).json({status: true,message: 'Data Updated',data: updatedTestimonial});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a testimonial by ID
exports.deleteTestimonialById = async (req, res) => {
    try {
        const deletedTestimonial = await TestamonialsData.findByIdAndDelete(req.params.id);
        if (!deletedTestimonial) {
            return res.status(200).json({status:fasle, message: 'Testimonial not found' });
        }
        res.status(200).json({status:true, message: 'Testimonial deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
