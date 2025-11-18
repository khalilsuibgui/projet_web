import "../styles/cart.css";
import { useState } from "react";

export default function Cart() {

  const [items, setItems] = useState([
    { id: 1, name: "Tomates Bio", price: 3.5, qty: 2 },
    { id: 2, name: "Pommes Rouges", price: 4.2, qty: 1 }
  ]);

  const updateQty = (id, delta) => {
    setItems(items.map(item =>
      item.id === id && item.qty + delta >= 1
        ? { ...item, qty: item.qty + delta }
        : item
    ));
  };

  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <div className="page-cart">

      <h1 className="title">Votre Panier</h1>

      <div className="cart-box">

        {items.map(item => (
          <div className="cart-item" key={item.id}>
            
            <div>
              <h3>{item.name}</h3>
              <p>{item.price.toFixed(2)} €</p>
            </div>

            <div className="qty-box">
              <button onClick={() => updateQty(item.id, -1)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.id, +1)}>+</button>
            </div>

            <div className="item-total">
              {(item.qty * item.price).toFixed(2)} €
            </div>

          </div>
        ))}

        <div className="cart-total">
          <h2>Total : {total.toFixed(2)} €</h2>
          <button className="btn-order">Passer la commande</button>
        </div>

      </div>

    </div>
  );
}
