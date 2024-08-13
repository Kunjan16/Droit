const BLOGSDATA = require('../../modles/webData/blogsDataModel');

// Create a new blog entry
exports.createBlog = async (req, res) => {
    try {
        const blogEntry = new BLOGSDATA({
            title: req.body.title,
            description: req.body.description,
            content: req.body.content,
            buttonName: req.body.buttonName,
            buttonLink: req.body.buttonLink,
        });
        const savedBlog = await blogEntry.save();
        res.status(201).json(savedBlog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all blog entries
exports.getAllBlogs = async (req, res) => {
    try {
        const blogEntries = await BLOGSDATA.find();
        res.status(200).json(blogEntries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a blog entry by ID
exports.getBlogById = async (req, res) => {
    try {
        const blogEntry = await BLOGSDATA.findById(req.params.id);
        if (!blogEntry) {
            return res.status(404).json({ message: 'Blog entry not found' });
        }
        res.status(200).json(blogEntry);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a blog entry by ID
exports.updateBlogById = async (req, res) => {
    try {
        const updatedBlog = await BLOGSDATA.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                description: req.body.description,
                content: req.body.content,
                buttonName: req.body.buttonName,
                buttonLink: req.body.buttonLink,
            },
            { new: true, runValidators: true }
        );
        if (!updatedBlog) {
            return res.status(404).json({ message: 'Blog entry not found' });
        }
        res.status(200).json(updatedBlog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a blog entry by ID
exports.deleteBlogById = async (req, res) => {
    try {
        const deletedBlog = await BLOGSDATA.findByIdAndDelete(req.params.id);
        if (!deletedBlog) {
            return res.status(404).json({ message: 'Blog entry not found' });
        }
        res.status(200).json({ message: 'Blog entry deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
