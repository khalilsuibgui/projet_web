import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";
import "../styles/header.css";

export default function Header() {
  const { user, producer, logout } = useAuth();

  return (
    <header className="header">
      <Link to="/" className="logo">AgriLink</Link>

      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/products">Produits</Link>
        <Link to="/producers">Producteurs</Link>
        <Link to="/cart">Panier</Link>

        {user ? (
          <>
            <span className="welcome">Bonjour, {producer?.name || user?.name}</span>

            {/* PHOTO PRODUCTEUR */}
            {producer?.image && (
              <img
                src={producer.image}
                alt="producteur"
                className="profile-pic"
              />
            )}

            {user.role === "producer" && (
              <Link to="/producer" className="producer-btn">Espace Producteur</Link>
            )}

            <button onClick={logout} className="logout-btn">
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Connexion</Link>
            <Link to="/register">Inscription</Link>
          </>
        )}
      </nav>
    </header>
  );
}
