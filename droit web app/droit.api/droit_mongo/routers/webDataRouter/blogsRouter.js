const express = require('express');
const router = express.Router();
const blogsController = require('../../controllers/webDataControllers/blogsController');

// Create a new blog entry
router.post('/blogs', blogsController.createBlog);

// Get all blog entries
router.get('/blogs', blogsController.getAllBlogs);

// Get a blog entry by ID
router.get('/blogs/:id', blogsController.getBlogById);

// Update a blog entry by ID
router.put('/blogs/:id', blogsController.updateBlogById);

// Delete a blog entry by ID
router.delete('/blogs/:id', blogsController.deleteBlogById);

module.exports = router;
