import { useState } from "react";
import api from "../api/axiosClient";
import {useAuth} from "../hooks/useAuth.jsx";
import "../styles/addProduct.css";

export default function AddProduct() {
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageFile) {
      alert("Veuillez sélectionner une image !");
      return;
    }

    setLoading(true);

    try {
      // 1) Upload image vers Cloudinary
      const formData = new FormData();
      formData.append("image", imageFile);

      const uploadRes = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const imageUrl = uploadRes.data.url;

      // 2) Créer le produit avec l'URL Cloudinary
      const productData = {
        name,
        price,
        stock,
        description,
        image: imageUrl,
        producer: user.id,
      };

      await api.post("/products", productData);

      alert("Produit ajouté avec succès !");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'ajout du produit.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-container">
      <h2>Ajouter un produit</h2>

      <form onSubmit={handleSubmit} enctype="multipart/form-data">
        <label>Nom du produit</label>
        <input 
          type="text" 
          onChange={(e) => setName(e.target.value)} 
          required 
        />

        <label>Prix (€)</label>
        <input 
          type="number" 
          onChange={(e) => setPrice(e.target.value)} 
          required 
        />

        <label>Stock</label>
        <input 
          type="number" 
          onChange={(e) => setStock(e.target.value)} 
          required 
        />

        <label>Description</label>
        <textarea 
          onChange={(e) => setDescription(e.target.value)} 
          required 
        ></textarea>

        <label>Image du produit</label>
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleImageChange} 
          required 
        />

        <button type="submit" disabled={loading}>
          {loading ? "Envoi en cours..." : "Ajouter le produit"}
        </button>
      </form>
    </div>
  );
}
