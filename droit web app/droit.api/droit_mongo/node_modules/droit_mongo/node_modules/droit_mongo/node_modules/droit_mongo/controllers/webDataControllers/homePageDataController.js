import HomeData from '../../modles/webData/HomePageDataModel.js';

// Create a new HomePageData document
export async function createHomePageData(req, res) {
    try {
        const newHomePageData = new HomeData(req.body);
        const savedData = await newHomePageData.save();
        res.status(201).json(savedData);
    } catch (error) {
        res.status(500).json({ message: 'Error creating HomePageData', error });
    }
}

// Get all HomePageData documents
export async function getAllHomePageData(req, res) {
    try {
        const allHomePageData = await HomeData.find();
        res.status(200).json(allHomePageData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching HomePageData', error });
    }
}

// Get a specific HomePageData document by ID
export async function getHomePageDataById(req, res) {
    try {
        const homePageData = await HomeData.findById(req.params.id);
        if (!homePageData) {
            return res.status(404).json({ message: 'HomePageData not found' });
        }
        res.status(200).json(homePageData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching HomePageData', error });
    }
}

// Update a specific HomePageData document by ID
export async function updateHomePageDataById(req, res) {
    try {
        const updatedHomePageData = await HomeData.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedHomePageData) {
            return res.status(404).json({ message: 'HomePageData not found' });
        }
        res.status(200).json(updatedHomePageData);
    } catch (error) {
        res.status(500).json({ message: 'Error updating HomePageData', error });
    }
}

// Delete a specific HomePageData document by ID
export async function deleteHomePageDataById(req, res) {
    try {
        const deletedHomePageData = await HomeData.findByIdAndDelete(req.params.id);
        if (!deletedHomePageData) {
            return res.status(404).json({ message: 'HomePageData not found' });
        }
        res.status(200).json({ message: 'HomePageData deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting HomePageData', error });
    }
}
