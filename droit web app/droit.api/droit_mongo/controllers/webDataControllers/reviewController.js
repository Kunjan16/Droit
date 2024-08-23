import REVIEW from '../../modles/webData/reviewDataModel.js';

// Create a new review
export async function createReview(req, res) {
    try {
        const newReview = new REVIEW(req.body);
        const savedReview = await newReview.save();
        res.status(201).json(savedReview);
    } catch (error) {
        res.status(500).json({ message: 'Error creating review', error });
    }
}

// Get all reviews
export async function getAllReviews(req, res) {
    try {
        const reviews = await REVIEW.find();
        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching reviews', error });
    }
}

// Get a specific review by ID
export async function getReviewById(req, res) {
    try {
        const review = await REVIEW.findById(req.params.id);
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }
        res.status(200).json(review);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching review', error });
    }
}

// Update a specific review by ID
export async function updateReviewById(req, res) {
    try {
        const updatedReview = await REVIEW.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedReview) {
            return res.status(404).json({ message: 'Review not found' });
        }
        res.status(200).json(updatedReview);
    } catch (error) {
        res.status(500).json({ message: 'Error updating review', error });
    }
}

// Delete a specific review by ID
export async function deleteReviewById(req, res) {
    try {
        const deletedReview = await REVIEW.findByIdAndDelete(req.params.id);
        if (!deletedReview) {
            return res.status(404).json({ message: 'Review not found' });
        }
        res.status(200).json({ message: 'Review deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting review', error });
    }
}
