import "./Products.css";
import products from "../../data/products";
import ProductCard from "../../componets/ProductCard/ProductsCard"
import Footer from "../../componets/Footer/Footer";

function Products() {
  return (
    <>
    <section className="products-page">
      <h1>Nuestros Productos</h1>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
    <Footer />
    </>
  );
}

export default Products;
