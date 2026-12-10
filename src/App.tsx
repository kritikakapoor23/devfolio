import Header from "./components/Header";
import Hero from "./components/Hero";
import Speciality from "./components/Speciality";
import ExperienceSection from "./components/ExperienceSection";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useReveal } from "./hooks/useReveal";

function App() {
  useReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Speciality />
        <ExperienceSection />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
