import "./Gallery.css";

function Gallery() {
  const images = [
    "/img/prendas/prenda1.jpeg",
    "/img/muñecos/m1.jpeg",
    "/img/bolsos/bolso1.jpeg",
    "/img/tops/tops1.jpeg",
  ];

  return (
    <section className="gallery">
      <h2>Galería de trabajos</h2>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div key={index} className="gallery-item">
            <img src={img} alt="crochet" />

            <div className="overlay">
              <span>Hecho a mano</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
