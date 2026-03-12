import "./Products.css";
import products from "../../data/products";
import ProductCard from "../ProductCard/ProductsCard";

function Products() {
  return (
    <section className="products">
      <h2>Nuestros Productos</h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Products;
