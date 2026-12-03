import About from "./Pages/About";
import Header from "./Pages/Header";
import HeroSection from "./Pages/HeroSection";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";
import Footer from "./Pages/Footer";
import Skill from "./Pages/Skill";
import { Toaster } from "sonner";


function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
        <Toaster position="top-right" richColors />
       <Header/>
      <main>  
      <HeroSection/>
      <About/>
      <Services/>
      <Contact/>
      <Skill/>
    </main>
    <Footer/>
   
    </div>
  )
}

export default App



