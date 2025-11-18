import express from "express";
import upload from "../middleware/multer.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import {
  getProducerByUser,
  createProducer,
  updateProducer
} from "../controllers/producerController.js";



const router = express.Router();

// Récupérer les infos du producteur connecté
router.get("/me", verifyToken, getProducerByUser);

// Ajouter les infos du producteur
router.post("/", verifyToken, upload.single("image"), createProducer);

// Modifier les infos du producteur
router.put("/", verifyToken, upload.single("image"), updateProducer);



export default router;
