import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import {useAuth} from "../hooks/useAuth.jsx";
import { Link } from "react-router-dom";
import "../styles/myProducts.css";

export default function MyProducts() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);

  // Charger les produits du producteur connecté
  useEffect(() => {
    if (user) {
      api
        .get(`/products/producer/${user.id}`)
        .then((res) => setProducts(res.data))
        .catch((err) => console.log(err));
    }
  }, [user]);

  // SUPPRIMER PRODUIT
  const deleteProduct = async (id) => {
    if (!window.confirm("Voulez-vous supprimer ce produit ?")) return;

    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      alert("Erreur suppression : " + err.response.data.message);
    }
  };

  return (
    <div className="my-products-container">
      <h2>Mes Produits</h2>

      <Link to="/add-product" className="add-btn">
        ➕ Ajouter un nouveau produit
      </Link>

      <div className="products-list">
        {products.length === 0 ? (
          <p>Aucun produit pour le moment.</p>
        ) : (
          products.map((product) => (
            <div className="product-card" key={product._id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>Prix : {product.price} DT</p>
              <p>Stock : {product.stock} Kg</p>

              <div className="actions">
                <Link
                  className="edit-btn"
                  to={`/modifier-product/${product._id}`}
                >
                  Modifier
                </Link>

                <button
                  className="delete-btn"
                  onClick={() => deleteProduct(product._id)}
                >
                  Supprimer
                </button>
                

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
