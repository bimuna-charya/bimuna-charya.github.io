import { MotionConfig } from 'framer-motion';
import { useActiveSection } from './hooks/useActiveSection';
import { navItems } from './data/portfolio';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import { Experience, Focus, Education } from './components/Career';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

const ids = navItems.map(item => item.id);
export default function App() {
  const activeSection = useActiveSection(ids);
  return <MotionConfig reducedMotion="user">
    <a href="#home" className="skip">Skip to content</a>
    <Navbar activeSection={activeSection} />
    <main>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Focus />
      <Education />
      <Certifications />
      <Contact />
    </main>
    <Footer />
    <BackToTop />
  </MotionConfig>;
}
