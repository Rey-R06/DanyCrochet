import Hero from "../../componets/Hero/Hero"
import Featured from "../../componets/Featured/Featured"
import HowToBuy from "../../componets/HowToBuy/HowToBuy"
import Gallery from "../../componets/Gallery/Gallery"
import WhatsAppCTA from "../../componets/WhatsAppCTA/WhatsAppCTA"
import Navbar from "../../componets/Navbar/NavBar";
import Footer from "../../componets/Footer/Footer"

function Home(){

return(
<>
<Navbar />
<Hero/>
<Featured/>
<HowToBuy/>
<Gallery/>
<WhatsAppCTA/>
<Footer />
</>
)

}

export default Home
