import BoostLinks from "./Components/BoostLinks";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import ShortenInput from "./Components/ShortenInput";

function App() {
  const navLinks = [
    { id: 1, text: 'Features', href: "#" },
    { id: 2, text: 'Pricing', href: "#" },
    { id: 3, text: 'Resources', href: "#" }
  ];

  return (
    <>
      <Header navlinks={navLinks} />
      <main>
        <Hero />
        <ShortenInput />
        <BoostLinks />
      </main>
      <Footer />
    </>
  )
}

export default App
