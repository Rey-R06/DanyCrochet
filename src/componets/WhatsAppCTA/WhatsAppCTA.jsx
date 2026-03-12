import "./WhatsAppCTA.css";

function WhatsAppCTA() {
  const phone = "573147855490";

  const message =
    "Hola, quiero información sobre los productos de Dany Crochet";

  const link = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <section className="whatsapp-cta">
      <div className="cta-container">
        <h2>¿Te gustó algún producto?</h2>

        <p>Haz tu pedido ahora por WhatsApp y recibe atención personalizada.</p>

        <a href={link} target="_blank" className="cta-button">
          Escribir por WhatsApp
        </a>
      </div>
    </section>
  );
}

export default WhatsAppCTA;
