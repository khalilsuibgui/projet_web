import cloudinary from "../config/cloudinary.js";

export const uploadImage = async (req, res) => {
  try {
    const file = req.file;

    // Upload sur Cloudinary
    const uploaded = await cloudinary.uploader.upload_stream(
      { folder: "agrilink" }, // dossier Cloudinary
      (error, result) => {
        if (error) return res.status(500).json({ error });
        return res.json({ url: result.secure_url });
      }
    );

    uploaded.end(file.buffer);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
