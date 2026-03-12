import "./Featured.css";

function Featured() {
  const phone = "573147855490";

  const message = "Hola quiero información del producto destacado";

  const link = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <section className="featured">
      <div className="featured-container">
        <div className="featured-image">
          <img src="/img/muñecos/m1.jpeg" alt="Producto destacado" />
        </div>

        <div className="featured-info">
          <h2>Producto Destacado</h2>

          <h3>Osito Crochet</h3>

          <p>
            Muñeco tejido completamente a mano, perfecto para regalo o
            decoración.
          </p>

          <span className="featured-price">$30.000</span>

          <a href={link} target="_blank" className="featured-btn">
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default Featured;
