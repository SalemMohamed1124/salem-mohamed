import Navbar from "../components/portfolio/Navbar";
import Hero from "../components/portfolio/Hero";
import About from "../components/portfolio/About";
import Projects from "../components/portfolio/Projects";
import ToolsCarousel from "../components/portfolio/ToolsCarousel";
import Contact from "../components/portfolio/Contact";
import Footer from "../components/portfolio/Footer";
import HomePageShell from "../components/portfolio/HomePageShell";



export default function Page() {
  return (
    <HomePageShell>
      <div className="flex flex-col ">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <ToolsCarousel />
        <Contact />
        <Footer />
      </div>
    </HomePageShell>
  )
}
