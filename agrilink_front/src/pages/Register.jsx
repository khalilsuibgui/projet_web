import { useState } from "react";
import api from "../api/axiosClient";
import "../styles/auth.css";

export default function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "buyer",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/register", {
        name: form.firstName + " " + form.lastName,
        email: form.email,
        password: form.password,
        role: form.role,
      });

      alert("Inscription réussie !");
      localStorage.setItem("token", res.data.token);
      window.location.href = "/";
    } catch (err) {
      alert("Erreur : " + err.response.data.message);
    }
  };

  return (
    <div className="auth-container">
      <h2>Créer un compte</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="firstName"
          placeholder="Prénom"
          onChange={handleChange}
        />

        <input
          name="lastName"
          placeholder="Nom"
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Mot de passe"
          onChange={handleChange}
        />

        <select name="role" onChange={handleChange}>
          <option value="buyer">Acheteur</option>
          <option value="producer">Producteur</option>
        </select>

        <button type="submit">S'inscrire</button>
      </form>
    </div>
  );
}
