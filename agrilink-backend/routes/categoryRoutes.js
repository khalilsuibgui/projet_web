import express from "express";
import { getCategories, addCategory, deleteCategory } from "../controllers/categoryController.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";


const router = express.Router();

router.get("/", getCategories);     // Liste catégories
router.post("/", protect, isAdmin, addCategory);      // admin uniquement
router.delete("/:id", protect, isAdmin, deleteCategory);


export default router;
