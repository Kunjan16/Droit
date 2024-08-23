import ArticleDATA from '../../modles/webData/articlesDataModel.js';

// Create a new article entry
export async function createArticle(req, res) {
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
}

// Get all article entries
export async function getAllArticles(req, res) {
    try {
        const articleEntries = await ArticleDATA.find();
        res.status(200).json(articleEntries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Get an article entry by ID
export async function getArticleById(req, res) {
    try {
        const articleEntry = await ArticleDATA.findById(req.params.id);
        if (!articleEntry) {
            return res.status(404).json({ message: 'Article entry not found' });
        }
        res.status(200).json(articleEntry);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Update an article entry by ID
export async function updateArticleById(req, res) {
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
}

// Delete an article entry by ID
export async function deleteArticleById(req, res) {
    try {
        const deletedArticle = await ArticleDATA.findByIdAndDelete(req.params.id);
        if (!deletedArticle) {
            return res.status(404).json({ message: 'Article entry not found' });
        }
        res.status(200).json({ message: 'Article entry deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
