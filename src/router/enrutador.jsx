import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import GalleryPage from "../pages/GalleryPage/GallerryPage";
import Contact from "../pages/Contact/Contact";

export const enrutador = [
  {
    path: "/",
    element: (
      <>
        <Home />
      </>
    ),
  },
  {
    path: "/productos",
    element: (
      <>
        <Products />
      </>
    ),
  },
  {
    path: "/galeria",
    element: (
      <>
        <GalleryPage />
      </>
    ),
  },
  {
    path: "/contacto",
    element: (
      <>
        <Contact />
      </>
    ),
  },
];
