const ArticleDATA = require('../../modles/webData/articlesDataModel');

// Create a new article entry
exports.createArticle = async (req, res) => {
    try {
        const articleEntry = new ArticleDATA({
            title: req.body.title,
            description: req.body.description,
            content: req.body.content,
            buttonName: req.body.buttonName,
            buttonLink: req.body.buttonLink,
        });
        const savedArticle = await articleEntry.save();
        res.status(201).json(savedArticle);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all article entries
exports.getAllArticles = async (req, res) => {
    try {
        const articleEntries = await ArticleDATA.find();
        res.status(200).json(articleEntries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get an article entry by ID
exports.getArticleById = async (req, res) => {
    try {
        const articleEntry = await ArticleDATA.findById(req.params.id);
        if (!articleEntry) {
            return res.status(404).json({ message: 'Article entry not found' });
        }
        res.status(200).json(articleEntry);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update an article entry by ID
exports.updateArticleById = async (req, res) => {
    try {
        const updatedArticle = await ArticleDATA.findByIdAndUpdate(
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
        if (!updatedArticle) {
            return res.status(404).json({ message: 'Article entry not found' });
        }
        res.status(200).json(updatedArticle);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete an article entry by ID
exports.deleteArticleById = async (req, res) => {
    try {
        const deletedArticle = await ArticleDATA.findByIdAndDelete(req.params.id);
        if (!deletedArticle) {
            return res.status(404).json({ message: 'Article entry not found' });
        }
        res.status(200).json({ message: 'Article entry deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
