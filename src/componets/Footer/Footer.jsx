import "./Footer.css";

function Footer() {
  const phone = "573147855490";

  const link = `https://wa.me/${phone}`;

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src="/img/logo/logo.png" alt="Dany Crochet logo" />

          <p>Muñecos y detalles tejidos a mano con amor 🧶</p>
        </div>

        <div className="footer-contact">
          <h3>Contacto</h3>

          <a href={link} target="_blank">
            WhatsApp
          </a>

          <p>314 785 5490</p>
        </div>

        <div className="footer-social">
          <h3>Redes</h3>

          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Dany Crochet - Todos los derechos reservados</p>
      </div>
    </footer>
  );
}

export default Footer;
