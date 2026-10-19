import About from "./Pages/About";
import Header from "./Pages/Header";
import HeroSection from "./Pages/HeroSection";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";
import Footer from "./Pages/Footer";


function App() {
  return (
    <div className="min-h-screen bg-[#ffffff]">
       <Header/>
      <main>  
      <HeroSection/>
      <About/>
      <Services/>
      <Contact/>
    </main>
    <Footer/>
    </div>
  )
}

export default App