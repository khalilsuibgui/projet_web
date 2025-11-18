import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
dotenv.config();



const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connexion à MongoDB
connectDB();

// Routes
import productRoutes from "./routes/productRoutes.js";
app.use("/api/products", productRoutes);

// Route test
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API AgriLink fonctionne 🚜" });
});

// Lancement serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur backend AgriLink sur http://localhost:${PORT}`);
});

import userRoutes from "./routes/UserRoutes.js";
app.use("/api/users", userRoutes);

import producerRoutes from "./routes/producerRoutes.js";
app.use("/api/producers", producerRoutes);

import cartRoutes from "./routes/cartRoutes.js";
app.use("/api/cart", cartRoutes);

import orderRoutes from "./routes/orderRoutes.js";
app.use("/api/orders", orderRoutes);

import reviewRoutes from "./routes/reviewRoutes.js";
app.use("/api/reviews", reviewRoutes);

import categoryRoutes from "./routes/categoryRoutes.js";
app.use("/api/categories", categoryRoutes);

import uploadRoutes from "./routes/uploadRoutes.js";
app.use("/api/upload", uploadRoutes);

import authRoutes from "./routes/authRoutes.js";
app.use("/api/auth", authRoutes);

console.log("Cloudinary env ===>");
console.log("CLOUDINARY_CLOUD_NAME:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("CLOUDINARY_API_KEY:", process.env.CLOUDINARY_API_KEY);
console.log("CLOUDINARY_API_SECRET:", process.env.CLOUDINARY_API_SECRET);
