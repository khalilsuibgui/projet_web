import {useAuth} from "../hooks/useAuth";
import "../styles/addProduct.css";
import { Link } from "react-router-dom";


export default function ProducerDashboard() {
  const { user } = useAuth();

  return (
    <div className="auth-container">
      <h2>Espace Producteur</h2>
      <p>Bienvenue {user?.name} 👨‍🌾</p>

      <div style={{ marginTop: "20px" }}>
        <p>Ici vous pouvez :</p>
        <ul>
          <li>✔ Ajouter vos produits</li>
          <li>✔ Gérer vos stocks</li>
          <li>✔ Voir vos ventes</li>
          <li>✔ Modifier votre profil producteur</li>
        </ul>
      </div>
      <Link to="/add-product" className="btn">
      ➕ Ajouter un produit
      </Link>
      <Link to="/my-products" className="btn">
      📦 Mes Produits
      </Link>

      <p>
      <Link to="/producer/profile" className="btn">
      Mon Profile
      </Link>
      </p>


    </div>
  );
}
