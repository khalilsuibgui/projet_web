import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosClient";
import "../styles/productForm.css"; // tu crées ce fichier après

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [product, setProduct] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
    image: "",
  });

  const [newImage, setNewImage] = useState(null);
  const [preview, setPreview] = useState("");

  // Charger les infos du produit
  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
        setPreview(res.data.image);
        setLoading(false);
      } catch (err) {
        setErrorMsg("Impossible de charger le produit.");
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  // Gérer la sélection d'une nouvelle image
  function handleImageChange(e) {
    const file = e.target.files[0];
    setNewImage(file);
    setPreview(URL.createObjectURL(file));
  }

  // Gérer les champs du formulaire
  function handleChange(e) {
    setProduct({ ...product, [e.target.name]: e.target.value });
  }

  // Envoi du formulaire
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setSending(true);

    try {
      let imageUrl = product.image;

      // Si une nouvelle image est envoyée
      if (newImage) {
        const formData = new FormData();
        formData.append("image", newImage);

        const uploadRes = await api.post("/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        imageUrl = uploadRes.data.url;
      }

      const updatedProduct = {
        ...product,
        image: imageUrl,
      };

      await api.put(`/products/${id}`, updatedProduct);

      alert("Produit modifié avec succès !");
      navigate("/my-products");
    } catch (err) {
      console.error(err);
      setErrorMsg("Erreur lors de la modification du produit.");
    } finally {
      setSending(false);
    }
  }

  if (loading) return <p className="loader">Chargement...</p>;

  return (
    <div className="product-form-container">
      <h2>Modifier le produit</h2>

      {errorMsg && <p className="error-msg">{errorMsg}</p>}

      <form onSubmit={handleSubmit} className="product-form">
        <label>Nom du produit :</label>
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        />

        <label>Prix (€) :</label>
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <label>Stock :</label>
        <input
          type="number"
          name="stock"
          value={product.stock}
          onChange={handleChange}
          required
        />

        <label>Description :</label>
        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          required
        ></textarea>

        <label>Image du produit :</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />

        {preview && (
          <img src={preview} alt="Preview" className="preview-image" />
        )}

        <button type="submit" disabled={sending} className="save-btn">
          {sending ? "Enregistrement..." : "Enregistrer"}
        </button>
      </form>
    </div>
  );
}
