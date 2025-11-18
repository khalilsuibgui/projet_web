import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

// Fix pour __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dossier temporaire
const uploadPath = path.join(__dirname, "../uploads");

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  },
});

// Export par défaut !
const upload = multer({ storage });

export default upload;
