import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { personalInfo } from '../data';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-3 shadow-lg shadow-black/40'
          : 'bg-[#050505]/40 backdrop-blur-sm border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo - Matching the Editorial Aesthetic style */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, '#home')}
            className="flex items-center space-x-3 text-lg font-bold font-sans tracking-tight text-white group"
            id="nav-logo"
          >
            <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/20 text-sm">
              GM
            </div>
            <span className="text-sm uppercase font-bold tracking-[0.2em] group-hover:text-cyan-400 transition-colors">GOBINATH M.</span>
          </a>

          {/* Desktop Nav - Matching Editorial uppercase tracking */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2" id="nav-desktop-menu">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-[0.15em] transition-all duration-200 relative ${
                    isActive ? 'text-cyan-400' : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  id={`nav-item-${item.name.toLowerCase()}`}
                >
                  {item.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full shadow-[0_0_8px_#06b6d4]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Social Icons (Desktop) - Editorial Gray/White Hover */}
          <div className="hidden md:flex items-center space-x-1" id="nav-social-icons">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
              aria-label="GitHub Profile"
              id="nav-social-github"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
              aria-label="LinkedIn Profile"
              id="nav-social-linkedin"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
              aria-label="Email Gobinath"
              id="nav-social-email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center" id="nav-mobile-toggle">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none focus:ring-1 focus:ring-cyan-500"
              aria-expanded="false"
              id="nav-toggle-btn"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Editorial Dark Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-black/95 backdrop-blur-lg border-b border-white/10 overflow-hidden"
            id="nav-mobile-menu"
          >
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    className={`block px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-[0.2em] transition-colors ${
                      isActive
                        ? 'text-cyan-400 bg-cyan-500/10 border-l-2 border-cyan-500 pl-3'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                    id={`mobile-nav-item-${item.name.toLowerCase()}`}
                  >
                    {item.name}
                  </a>
                );
              })}

              {/* Social Links for mobile */}
              <div className="flex items-center space-x-6 pt-4 px-4 border-t border-white/10 mt-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
                  id="mobile-nav-github"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
                  id="mobile-nav-linkedin"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
