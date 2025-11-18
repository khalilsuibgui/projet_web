import "../styles/products.css";

export default function Products() {

  const products = [
    {
      id: 1,
      name: "Tomates Bio",
      price: 3.5,
      image: "https://images.pexels.com/photos/65174/pexels-photo-65174.jpeg"
    },
    {
      id: 2,
      name: "Carottes Fraîches",
      price: 2.8,
      image: "https://images.pexels.com/photos/616404/pexels-photo-616404.jpeg"
    },
    {
      id: 3,
      name: "Pommes Rouges",
      price: 4.2,
      image: "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg"
    },
    {
      id: 4,
      name: "Laitue Verte",
      price: 1.9,
      image: "https://images.pexels.com/photos/2982449/pexels-photo-2982449.jpeg"
    },
  ];

  return (
    <div className="page-products">

      <h1 className="title">Nos Produits</h1>

      <div className="products-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <img src={p.image} alt={p.name} />

            <h3>{p.name}</h3>
            <p className="price">{p.price.toFixed(2)} €</p>

            <button className="btn-add">Ajouter au panier</button>
          </div>
        ))}
      </div>
    </div>
  );
}
