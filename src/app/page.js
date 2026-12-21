import About from "../components/About";
import Achievements from "../components/Achievements";
import AmbientBackdrop from "../components/AmbientBackdrop";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import ScrollRevealObserver from "../components/ScrollRevealObserver";
import Services from "../components/Services";
import Skills from "../components/Skills";
import StatsStrip from "../components/StatsStrip";

export default function HomePage() {
  return (
    <>
      <ScrollRevealObserver />
      <AmbientBackdrop />
      <Navbar />

      <main>
        <Hero />
        <StatsStrip />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
