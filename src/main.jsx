import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import NavBar from './componets/Navbar/NavBar'
import Hero from './componets/Hero/Hero'
import Gallery from './componets/Gallery/Gallery'
import Featured from './componets/Featured/Featured'
import HowToBuy from './componets/HowToBuy/HowToBuy'
import WhatsAppCTA from './componets/WhatsAppCTA/WhatsAppCTA'
import Footer from './componets/Footer/Footer'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <NavBar />
      <Hero />
      <Featured />
      <HowToBuy />
      <Gallery />
      <WhatsAppCTA />
      <Footer />
  </StrictMode>,
)
