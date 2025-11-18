import "../styles/home.css";
import "../styles/global.css";

export default function Home() {
  return (
    <div className="page">

      {/* HERO ====================================== */}
      <section className="hero">
        <img
          src="https://images.pexels.com/photos/952481/pexels-photo-952481.jpeg"
          alt="Farm"
        />

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1 className="hero-title">
            Grown with Care, Delivered with Purpose 🌱
          </h1>

          <p className="hero-subtitle">
            Fresh, organic produce directly from passionate farmers.
          </p>

          <div className="hero-buttons">
            <a href="/products" className="btn primary">Voir les Produits</a>
            <a href="/producers" className="btn secondary">Nos Producteurs</a>
          </div>
        </div>
      </section>

      {/* OUR STORY ================================= */}
      <section className="section">
        <h2 className="section-title">Our Story</h2>

        <p className="section-text">
          AgriLink started with a simple vision — making healthy, chemical-free produce accessible
          for everyone. We connect responsible consumers with passionate local farmers.
        </p>

        <a href="/about" className="btn learn-more">Learn More</a>
      </section>

      {/* IMAGE GRID + STATS ========================= */}
      <section className="section">
        <div className="image-grid">
          <img src="https://images.pexels.com/photos/616404/pexels-photo-616404.jpeg" />
          <img src="https://images.pexels.com/photos/265947/pexels-photo-265947.jpeg" />
          <img src="https://images.pexels.com/photos/2982449/pexels-photo-2982449.jpeg" />
          <img src="https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg" />
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>100%</h3> <p>Certified Organic</p>
          </div>

          <div className="stat-card">
            <h3>50+</h3> <p>Partner Farmers</p>
          </div>

          <div className="stat-card">
            <h3>300+</h3> <p>Products Available</p>
          </div>

          <div className="stat-card">
            <h3>24/7</h3> <p>Online Orders</p>
          </div>
        </div>
      </section>

      {/* HARVEST =================================== */}
      <section className="section">
        <h2 className="section-title">Our Harvest — Pure, Fresh, Organic.</h2>

        <div className="image-grid">
          <img src="https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg" />
          <img src="https://images.pexels.com/photos/65174/pexels-photo-65174.jpeg" />
          <img src="https://images.pexels.com/photos/736459/pexels-photo-736459.jpeg" />
          <img src="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg" />
        </div>

        <a className="btn catalog-btn" href="/products">Request Full Catalog</a>
      </section>

      {/* PROMISE TO THE PLANET ===================== */}
      <section className="section promise">
        <h2 className="section-title">Our Promise to the Planet</h2>

        <div className="promise-grid">
          <div className="promise-card">
            <span className="emoji">🌿</span>
            <h3>Organic Produce Only</h3>
            <p>We avoid harmful chemicals and pesticides to protect health and soil quality.</p>
          </div>

          <div className="promise-card">
            <span className="emoji">🌾</span>
            <h3>Eco Integration</h3>
            <p>Farming practices that respect biodiversity and reduce emissions.</p>
          </div>

          <div className="promise-card">
            <span className="emoji">🌱</span>
            <h3>Eco-friendly Culture</h3>
            <p>We inspire responsible consumption and environmental awareness.</p>
          </div>
        </div>
      </section>

      {/* BLOG ====================================== */}
      <section className="section blog-section">
  <h2 className="section-title">Blog</h2>

  <div className="blog-grid">
    <div className="blog-card">
      <img src="https://images.pexels.com/photos/736459/pexels-photo-736459.jpeg" />
      <h3>L’Art de Consommer Local</h3>
      <p>Découvrez pourquoi le circuit court transforme notre alimentation.</p>
      <a href="#" className="read-more">Lire l’article →</a>
    </div>

    <div className="blog-card">
      <img src="https://images.pexels.com/photos/2253832/pexels-photo-2253832.jpeg" />
      <h3>Les bienfaits du bio</h3>
      <p>Comment reconnaître réellement un produit biologique ?</p>
      <a href="#" className="read-more">Lire l’article →</a>
    </div>

    <div className="blog-card">
      <img src="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg" />
      <h3>Agriculture durable</h3>
      <p>Les actions pour réduire l’impact environnemental.</p>
      <a href="#" className="read-more">Lire l’article →</a>
    </div>
  </div>
</section>


      {/* FAQ ======================================== */}
      <section className="section faq-section">
  <h2 className="section-title">FAQ</h2>

  <div className="faq-box">
    <details>
      <summary>Comment fonctionne AgriLink ?</summary>
      <p>AgriLink connecte directement les producteurs et les acheteurs locaux.</p>
    </details>

    <details>
      <summary>Quels produits puis-je commander ?</summary>
      <p>Fruits, légumes, produits laitiers et articles bio.</p>
    </details>

    <details>
      <summary>Comment soutenir les producteurs ?</summary>
      <p>En commandant via leur profil et en laissant un avis.</p>
    </details>
  </div>
</section>


      

 </div>
  );
}
