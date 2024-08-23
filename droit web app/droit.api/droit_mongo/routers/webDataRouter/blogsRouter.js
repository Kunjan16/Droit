import { Router } from 'express';
const router = Router();
import { createBlog, getAllBlogs, getBlogById, updateBlogById, deleteBlogById } from '../../controllers/webDataControllers/blogsController.js';

// Create a new blog entry
router.post('/blogs', createBlog);

// Get all blog entries
router.get('/blogs', getAllBlogs);

// Get a blog entry by ID
router.get('/blogs/:id', getBlogById);

// Update a blog entry by ID
router.put('/blogs/:id', updateBlogById);

// Delete a blog entry by ID
router.delete('/blogs/:id', deleteBlogById);

export default router;
