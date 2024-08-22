import BLOGSDATA from '../../modles/webData/blogsDataModel.js';

// Create a new blog entry
export async function createBlog(req, res) {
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
}

// Get all blog entries
export async function getAllBlogs(req, res) {
    try {
        const blogEntries = await BLOGSDATA.find();
        res.status(200).json(blogEntries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Get a blog entry by ID
export async function getBlogById(req, res) {
    try {
        const blogEntry = await BLOGSDATA.findById(req.params.id);
        if (!blogEntry) {
            return res.status(404).json({ message: 'Blog entry not found' });
        }
        res.status(200).json(blogEntry);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Update a blog entry by ID
export async function updateBlogById(req, res) {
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
}

// Delete a blog entry by ID
export async function deleteBlogById(req, res) {
    try {
        const deletedBlog = await BLOGSDATA.findByIdAndDelete(req.params.id);
        if (!deletedBlog) {
            return res.status(404).json({ message: 'Blog entry not found' });
        }
        res.status(200).json({ message: 'Blog entry deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
