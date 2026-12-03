import Navbar from "../components/NavBar"
import Header from "../components/Header";
import Collection from "../components/Collection";
import Marketsection from "../components/marketplace";
import Livedrop  from "../components/Livedrop";
import Sellers from "../components/Sellers"
import Create from "../components/Create";
import Footer from "../components/Footer";

function App() {

  return (
    <>
      <Navbar/>
      <Header/>
      <Collection />
      <Marketsection />
      <Livedrop />
      <Sellers />
      <Create />
      <Footer />
    </>
  )
}

export default App;
