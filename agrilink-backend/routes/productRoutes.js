import express from "express";
import upload from "../middleware/multer.js";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByProducer,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/producer/:id", getProductsByProducer);
router.get("/:id", getProductById);
router.post("/", createProduct);

router.delete("/:id", deleteProduct);
router.put("/:id", upload.single("image"), updateProduct);


export default router;
