import { Router } from 'express';
const router = Router();
import { createMenu, getAllMenus, getMenuById, updateMenuById, deleteMenuById } from '../../controllers/webDataControllers/menuController.js';

// Create a new menu entry
router.post('/menus', createMenu);

// Get all menu entries
router.get('/menus', getAllMenus);

// Get a menu entry by ID
router.get('/menus/:id', getMenuById);

// Update a menu entry by ID
router.put('/menus/:id', updateMenuById);

// Delete a menu entry by ID
router.delete('/menus/:id', deleteMenuById);

export default router;
