import { useState, useMemo } from "react";
import "./Products.css";
import products from "../../data/products";
import Navbar from "../../componets/Navbar/NavBar";
import ProductCard from "../../componets/ProductCard/ProductsCard";
import Footer from "../../componets/Footer/Footer";

function Products() {
  // null = nada seleccionado, pero se muestran todos los productos
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Genera la lista de categorías únicas a partir de los productos
  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))];
  }, []);

  // Filtra los productos según la categoría seleccionada
  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <Navbar />
      <section className="products-page">
        <h1>Nuestros Productos</h1>

        <nav className="products-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Products;