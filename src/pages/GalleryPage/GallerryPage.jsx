import "./GalleryPage.css";
import Navbar from "../../componets/NavBar/NavBar";
import Footer from "../../componets/Footer/Footer";
import Gallery from "../../componets/Gallery/Gallery";

function GalleryPage() {
  return (
    <>
    
      <Navbar />

      <section className="gallery-page">
        <h1>Nuestra Galería</h1>

        <p className="gallery-subtitle">Algunos trabajos hechos a mano</p>

        <Gallery />
      </section>

      <Footer />
    </>
  );
}

export default GalleryPage;
