const express = require('express');
const router = express.Router();
const menuController = require('../../controllers/webDataControllers/menuController');

// Create a new menu entry
router.post('/menus', menuController.createMenu);

// Get all menu entries
router.get('/menus', menuController.getAllMenus);

// Get a menu entry by ID
router.get('/menus/:id', menuController.getMenuById);

// Update a menu entry by ID
router.put('/menus/:id', menuController.updateMenuById);

// Delete a menu entry by ID
router.delete('/menus/:id', menuController.deleteMenuById);

module.exports = router;
