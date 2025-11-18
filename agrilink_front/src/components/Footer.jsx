import "./../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">
        <h3 className="footer-title">Subscribe to our Newsletter</h3>

        <div className="newsletter">
          <input type="email" placeholder="Votre email" />
          <button>S'abonner</button>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="col">
          <h4>AgriLink</h4>
          <p>Plateforme locale entre producteurs et acheteurs.</p>
        </div>

        <div className="col">
          <h4>Navigation</h4>
          <a href="/">Accueil</a>
          <a href="/products">Produits</a>
          <a href="/producers">Producteurs</a>
          <a href="/blog">Blog</a>
        </div>

        <div className="col">
          <h4>Suivez-nous</h4>
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
        </div>
      </div>

      <p className="copyright">
        © 2025 AgriLink — Tous droits réservés.
      </p>

    </footer>
  );
}
