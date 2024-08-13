const MenuDATA = require('../../modles/webData/menuDataModel');

// Create a new menu entry
exports.createMenu = async (req, res) => {
    try {
        const menuEntry = new MenuDATA({
            genral: req.body.genral,
        });
        const savedMenu = await menuEntry.save();
        res.status(201).json(savedMenu);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all menu entries
exports.getAllMenus = async (req, res) => {
    try {
        const menuEntries = await MenuDATA.find();
        res.status(200).json(menuEntries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a menu entry by ID
exports.getMenuById = async (req, res) => {
    try {
        const menuEntry = await MenuDATA.findById(req.params.id);
        if (!menuEntry) {
            return res.status(404).json({ message: 'Menu entry not found' });
        }
        res.status(200).json(menuEntry);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a menu entry by ID
exports.updateMenuById = async (req, res) => {
    try {
        const updatedMenu = await MenuDATA.findByIdAndUpdate(
            req.params.id,
            {
                genral: req.body.genral,
            },
            { new: true, runValidators: true }
        );
        if (!updatedMenu) {
            return res.status(404).json({ message: 'Menu entry not found' });
        }
        res.status(200).json(updatedMenu);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a menu entry by ID
exports.deleteMenuById = async (req, res) => {
    try {
        const deletedMenu = await MenuDATA.findByIdAndDelete(req.params.id);
        if (!deletedMenu) {
            return res.status(404).json({ message: 'Menu entry not found' });
        }
        res.status(200).json({ message: 'Menu entry deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
