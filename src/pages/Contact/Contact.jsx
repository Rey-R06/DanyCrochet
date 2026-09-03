import "./Contact.css";

import Navbar from "../../componets/Navbar/NavBar";
import Footer from "../../componets/Footer/Footer";


function Contact() {
  const phone = "573147855490";

  const message = "Hola, quiero información sobre los productos de crochet";

  const link = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <Navbar />

      <section className="contact-page">
        <h1>Contáctanos</h1>

        <p className="contact-subtitle">
          Si te gustó algún producto escríbenos y haz tu pedido
        </p>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Escríbenos directamente</h3>

            <a href={link} target="_blank" className="whatsapp-btn">
              Pedir por WhatsApp
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              className="instagram-btn"
            >
              Ver Instagram
            </a>
          </div>

          <form className="contact-form">
            <input type="text" placeholder="Tu nombre" required />

            <input type="email" placeholder="Tu correo" required />

            <textarea placeholder="Escribe tu mensaje"></textarea>

            <button type="submit">Enviar mensaje</button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;
