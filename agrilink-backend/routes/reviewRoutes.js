import express from "express";
import { createReview, getProductReviews, getProducerReviews } from "../controllers/reviewController.js";

const router = express.Router();

router.post("/", createReview);                          // ajouter un avis
router.get("/product/:productId", getProductReviews);    // avis produit
router.get("/producer/:producerId", getProducerReviews); // avis producteur

export default router;
