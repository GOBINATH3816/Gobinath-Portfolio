import React from 'react';
import { personalInfo } from '../data';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 py-12" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left branding */}
        <div className="text-center sm:text-left">
          <a
            href="#home"
            onClick={handleScrollToTop}
            className="text-sm font-bold text-white tracking-[0.2em] uppercase hover:text-cyan-400 transition-colors"
          >
            GOBINATH M.
          </a>
          <p className="text-gray-500 font-sans text-[10px] mt-1 uppercase tracking-widest font-bold">
            © {currentYear} All Rights Reserved. Built with React & Tailwind CSS.
          </p>
        </div>

        {/* Right Heart indicator */}
        <div className="flex items-center gap-1.5 text-gray-500 text-[10px] uppercase tracking-widest font-bold">
          <span>SOWING INNOVATION WITH</span>
          <Heart className="w-3.5 h-3.5 text-red-500 animate-pulse fill-red-500" />
          <span>IN TIRUPPUR, INDIA</span>
        </div>

      </div>
    </footer>
  );
}
