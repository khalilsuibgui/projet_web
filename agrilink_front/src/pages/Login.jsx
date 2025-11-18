import { useState } from "react";
import api from "../api/axiosClient";
import "../styles/auth.css";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1️⃣ Appel au backend
      const res = await api.post("/auth/login", form);

      // 2️⃣ Stocker token + user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // 3️⃣ Configurer axios pour la suite
      api.defaults.headers.common["Authorization"] = `Bearer ${res.data.token}`;

      // 4️⃣ Si c'est un producteur, charger son profil
      if (res.data.user.role === "producer") {
        const producerRes = await api.get("/producers/me");
        localStorage.setItem("producer", JSON.stringify(producerRes.data));
      }

      alert("Connexion réussie !");
      // 5️⃣ Rechargement vers la home pour que le Header lise localStorage
      window.location.href = "/";
    } catch (err) {
      console.error(err);
      alert(
        "Erreur : " +
          (err.response?.data?.message || "Connexion impossible")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Connexion</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Mot de passe"
          value={form.password}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
