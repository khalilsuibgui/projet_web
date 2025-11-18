import Review from "../models/Review.js";

// CREATE review
export const createReview = async (req, res) => {
  try {
    const review = await Review.create(req.body);
    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET reviews for a product
export const getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId })
      .populate("userId");

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET reviews for a producer
export const getProducerReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ producerId: req.params.producerId })
      .populate("userId");

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
