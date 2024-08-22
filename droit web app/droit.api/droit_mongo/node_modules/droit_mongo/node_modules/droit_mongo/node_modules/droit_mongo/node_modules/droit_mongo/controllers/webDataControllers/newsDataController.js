import NEWSDATA from '../../modles/webData/newsDataModel.js';

// Create a new news entry
export async function createNews(req, res) {
    try {
        const newsEntry = new NEWSDATA({
            title: req.body.title,
            description: req.body.description,
            content: req.body.content,
            buttonName: req.body.buttonName,
            buttonLink: req.body.buttonLink,
        });
        const savedNews = await newsEntry.save();
        res.status(201).json(savedNews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Get all news entries
export async function getAllNews(req, res) {
    try {
        const newsEntries = await NEWSDATA.find();
        res.status(200).json(newsEntries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Get a news entry by ID
export async function getNewsById(req, res) {
    try {
        const newsEntry = await NEWSDATA.findById(req.params.id);
        if (!newsEntry) {
            return res.status(404).json({ message: 'News entry not found' });
        }
        res.status(200).json(newsEntry);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Update a news entry by ID
export async function updateNewsById(req, res) {
    try {
        const updatedNews = await NEWSDATA.findByIdAndUpdate(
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
        if (!updatedNews) {
            return res.status(404).json({ message: 'News entry not found' });
        }
        res.status(200).json(updatedNews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Delete a news entry by ID
export async function deleteNewsById(req, res) {
    try {
        const deletedNews = await NEWSDATA.findByIdAndDelete(req.params.id);
        if (!deletedNews) {
            return res.status(404).json({ message: 'News entry not found' });
        }
        res.status(200).json({ message: 'News entry deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
