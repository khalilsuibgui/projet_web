import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import "../styles/producerProfile.css";

export default function ProducerProfile() {
  const [loading, setLoading] = useState(true);
  const [exists, setExists] = useState(false);
  const [sending, setSending] = useState(false);

  const [form, setForm] = useState({
    name: "",
    type: "agriculteur",
    location: "",
    phone: "",
    email: "",
    description: "",
    image: "",
  });

  const [newImage, setNewImage] = useState(null);
  const [preview, setPreview] = useState("");

  // Charger données producteur
  useEffect(() => {
    api.get("/producer/me")
      .then((res) => {
        if (res.data.exists) {
          setExists(true);
          setForm(res.data.producer);
          setPreview(res.data.producer.image);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Gestion formulaire
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleImage(e) {
    const file = e.target.files[0];
    setNewImage(file);
    setPreview(URL.createObjectURL(file));
  }

  // Envoi du formulaire
  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);

    try {
      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        if (key !== "image") formData.append(key, form[key]);
      });

      if (newImage) {
        formData.append("image", newImage);
      }

      const url = exists ? "/producer" : "/producer";

      const method = exists ? api.put : api.post;

      await method(url, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Profil enregistré !");
      window.location.reload();

    } catch (err) {
      alert("Erreur lors de l'enregistrement");
    }

    setSending(false);
  }

  if (loading) return <p className="loader">Chargement...</p>;

  return (
    <div className="producer-container">
      <h2>{exists ? "Mon Profil Producteur" : "Créer mon profil producteur"}</h2>

      <form className="producer-form" onSubmit={handleSubmit}>
        <label>Nom complet :</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Type :</label>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="agriculteur">Agriculteur</option>
          <option value="éleveur">Éleveur</option>
          <option value="coopérative">Coopérative</option>
        </select>

        <label>Localisation :</label>
        <input name="location" value={form.location} onChange={handleChange} required />

        <label>Téléphone :</label>
        <input name="phone" value={form.phone} onChange={handleChange} />

        <label>Email :</label>
        <input name="email" value={form.email} onChange={handleChange} />

        <label>Description :</label>
        <textarea name="description" value={form.description} onChange={handleChange}></textarea>

        <label>Photo :</label>
        <input type="file" accept="image/*" onChange={handleImage} />

        {preview && <img src={preview} className="preview" alt="aperçu" />}

        <button type="submit" disabled={sending} className="save-btn">
          {sending ? "Enregistrement..." : "Enregistrer"}
        </button>
      </form>
    </div>
  );
}
