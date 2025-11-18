import "../styles/producers.css";

export default function Producers() {

  const producers = [
    {
      id: 1,
      name: "Ferme du Soleil",
      location: "Tunis",
      image: "https://images.pexels.com/photos/2994252/pexels-photo-2994252.jpeg"
    },
    {
      id: 2,
      name: "Les Jardins Bio",
      location: "Bizerte",
      image: "https://images.pexels.com/photos/2994251/pexels-photo-2994251.jpeg"
    },
    {
      id: 3,
      name: "Domaine El Oued",
      location: "Nabeul",
      image: "https://images.pexels.com/photos/2994260/pexels-photo-2994260.jpeg"
    },
  ];

  return (
    <div className="page-producers">
      <h1 className="title">Nos Producteurs</h1>

      <div className="producers-grid">
        {producers.map((p) => (
          <div className="producer-card" key={p.id}>
            <img src={p.image} alt={p.name} />

            <h3>{p.name}</h3>
            <p className="loc">{p.location}</p>

            <button className="btn-profile">Voir le profil</button>
          </div>
        ))}
      </div>

    </div>
  );
}
