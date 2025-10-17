import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';
import Navigation from './components/Navigation';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white relative">
      <CustomCursor mousePosition={mousePosition} />
      <Navigation />
      <Hero />
      <Skills />
      <Projects />
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
