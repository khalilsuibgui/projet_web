import express from "express";
import multer from "../middleware/multer.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

const router = express.Router();

router.post("/", multer.single("image"), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);
    fs.unlinkSync(req.file.path); // supprimer l'image locale

    res.json({ url: result.secure_url });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    res.status(500).json({ message: "Erreur upload", error });
  }
});

export default router;
