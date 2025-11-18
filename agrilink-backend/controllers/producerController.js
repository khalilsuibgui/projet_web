import Producer from "../models/Producer.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// Voir infos producteur
export const getProducerByUser = async (req, res) => {
  try {
    const producer = await Producer.findOne({ userId: req.user.id });

    if (!producer)
      return res.status(200).json({ exists: false, producer: null });

    res.json({ exists: true, producer });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Créer infos producteur
export const createProducer = async (req, res) => {
  try {
    let imageUrl = "/default-producer.jpg";

    if (req.file) {
      const upload = await cloudinary.uploader.upload(req.file.path);
      imageUrl = upload.secure_url;
      fs.unlinkSync(req.file.path);
    }

    const producer = new Producer({
      userId: req.user.id,
      name: req.body.name,
      type: req.body.type,
      location: req.body.location,
      phone: req.body.phone,
      email: req.body.email,
      description: req.body.description,
      image: imageUrl,
    });

    await producer.save();

    res.json({ message: "Profil producteur créé", producer });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Modifier infos producteur
export const updateProducer = async (req, res) => {
  try {
    let producer = await Producer.findOne({ userId: req.user.id });

    if (!producer) return res.status(404).json({ message: "Profil introuvable" });

    let imageUrl = producer.image;

    if (req.file) {
      const upload = await cloudinary.uploader.upload(req.file.path);
      imageUrl = upload.secure_url;
      fs.unlinkSync(req.file.path);
    }

    producer.name = req.body.name;
    producer.type = req.body.type;
    producer.location = req.body.location;
    producer.phone = req.body.phone;
    producer.email = req.body.email;
    producer.description = req.body.description;
    producer.image = imageUrl;

    await producer.save();

    res.json({ message: "Profil mis à jour", producer });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};
