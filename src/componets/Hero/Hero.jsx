import { useState, useEffect } from "react";
import "./Hero.css";

function Hero() {
  const images = [
    "/img/hero/c1.jpg",
    "/img/hero/c2.jpg",
    "/img/hero/c3.jpg",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const phone = "573145845498"
";

  const message = "Hola quiero información sobre los productos de Dany Crochet";

  const link = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${images[currentImage]})` }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Dany Crochet</h1>

          <p>Muñecos y detalles tejidos a mano con amor</p>

          <div className="hero-buttons">
            <a className="btn-primary">Ver productos</a>

            <a href={link} target="_blank" className="btn-whatsapp">
              Pedir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
