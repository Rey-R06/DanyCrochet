import "./ProductCard.css";

function ProductCard({ product }) {
  const phone = "573147855490";

  const message = `Hola quiero comprar ${product.name}`;

  const link = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <span className="price">${product.price}</span>

      <a href={link} target="_blank" className="btn-buy">
        Pedir por WhatsApp
      </a>
    </div>
  );
}

export default ProductCard;
