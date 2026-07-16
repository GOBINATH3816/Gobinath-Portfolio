import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isMobile, setIsMobile] = useState(true);

  // Preloader timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Check if device is mobile (to disable cursor glow trail for performance/touch-friendliness)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Track mouse position for elegant dynamic background glow
  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  // Track active section via scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200; // Offset for navbar height/trigger position

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-gray-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Preloader Animation */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-[999] bg-[#050505] flex flex-col items-center justify-center gap-4 border-8 border-[#111]"
            id="preloader-overlay"
          >
            {/* Spinning futuristic core with cyan/indigo glow */}
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-full border-4 border-white/5" />
              <div className="absolute inset-0 rounded-full border-4 border-t-cyan-500 border-r-indigo-600 animate-spin shadow-[0_0_15px_rgba(6,182,212,0.3)]" />
              <div className="absolute inset-4 rounded-full bg-[#050505] flex items-center justify-center border border-white/10">
                <span className="font-mono text-xs font-bold text-cyan-400">GM</span>
              </div>
            </div>
            
            <div className="text-center space-y-1">
              <h2 className="font-sans font-black text-white text-lg tracking-[0.25em]">GOBINATH M</h2>
              <p className="font-mono text-[9px] uppercase text-gray-500 tracking-[0.3em] animate-pulse">
                INITIALIZING PORTFOLIO
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Background Hover Glow (Desktop only with Cyan/Indigo mix) */}
      {!isLoading && !isMobile && (
        <div
          className="fixed pointer-events-none z-30 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[100px] transition-transform duration-300 -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
          }}
        />
      )}

      {/* Main Page Layout */}
      {!isLoading && (
        <div className="flex flex-col min-h-screen">
          <Navbar activeSection={activeSection} />
          
          <main className="flex-grow">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Certifications />
            <Contact />
          </main>

          <Footer />
        </div>
      )}
    </div>
  );
}
