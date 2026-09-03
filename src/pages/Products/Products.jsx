import "./Products.css";
import products from "../../data/products";
import Navbar from "../../componets/Navbar/NavBar";
import ProductCard from "../../componets/ProductCard/ProductsCard"
import Footer from "../../componets/Footer/Footer";

function Products() {
  return (
    <>
    <Navbar/>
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
