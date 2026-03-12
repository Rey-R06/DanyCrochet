import "./HowToBuy.css";

function HowToBuy() {
  return (
    <section className="howToBuy">
      <h2>Cómo comprar</h2>

      <div className="steps">
        <div className="step">
          <span>1</span>
          <h3>Elige tu producto</h3>
          <p>Explora nuestros muñecos y detalles tejidos a mano.</p>
        </div>

        <div className="step">
          <span>2</span>
          <h3>Escríbenos por WhatsApp</h3>
          <p>Haz clic en el botón y envíanos tu mensaje.</p>
        </div>

        <div className="step">
          <span>3</span>
          <h3>Confirmamos tu pedido</h3>
          <p>Te informamos precio final y tiempo de entrega.</p>
        </div>

        <div className="step">
          <span>4</span>
          <h3>Recibe tu producto</h3>
          <p>Entrega acordada con el cliente.</p>
        </div>
      </div>
    </section>
  );
}

export default HowToBuy;
