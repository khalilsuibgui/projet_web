import express from "express";
import { getCart, addToCart, removeFromCart } from "../controllers/cartController.js";

const router = express.Router();

router.get("/:userId", getCart);          // obtenir panier
router.post("/add", addToCart);           // ajouter au panier
router.post("/remove", removeFromCart);   // retirer produit

export default router;
