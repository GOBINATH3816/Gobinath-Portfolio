import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Mail, ChevronDown } from 'lucide-react';
import { personalInfo } from '../data';

export default function Hero() {
  const roles = [
    'Software Developer',
    'AI Enthusiast',
    'Machine Learning Engineer',
    'Web Developer',
  ];

  const [currentRoleIdx, setCurrentRoleIdx] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = roles[currentRoleIdx];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentRoleIdx((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIdx]);

  // Handle manual scroll to sections
  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    // Generate a beautiful, print-friendly, formatted resume from our data to save or print
    window.print();
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] pt-20"
    >
      {/* Background Animated Gradients / Particles Mock */}
      <div className="absolute inset-0 z-0">
        {/* Deep mesh backgrounds */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-600/10 blur-[120px] animate-[pulse_8s_infinite]" />
        <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] rounded-full bg-indigo-600/10 blur-[150px] animate-[pulse_10s_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/5 blur-[180px]" />
        
        {/* Micro Grid Overlay for Futuristic Look */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left" id="hero-left-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-[10px] font-bold uppercase tracking-widest rounded-full mb-6 text-cyan-400"
              id="hero-tag"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_#06b6d4]" />
              Available for Internships & Projects
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              id="hero-main-header"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-black tracking-tight text-white leading-tight">
                Hi, I am{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 text-transparent bg-clip-text">
                  {personalInfo.fullName}
                </span>
              </h1>
            </motion.div>

            {/* Dynamic Typing Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-10 sm:h-12 flex items-center justify-center lg:justify-start"
              id="hero-typing-anim"
            >
              <p className="text-lg sm:text-2xl text-gray-300 font-sans font-medium">
                I am a{' '}
                <span className="text-cyan-400 border-r-2 border-cyan-400 animate-blink font-semibold px-1 py-0.5 bg-cyan-500/5 rounded">
                  {currentText}
                </span>
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 font-sans font-light leading-relaxed mb-8"
              id="hero-description"
            >
              {personalInfo.summary}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start pt-4"
              id="hero-ctas"
            >
              <button
                onClick={() => scrollToSection('#projects')}
                className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold text-sm rounded-xl hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2 group hover:-translate-y-0.5"
                id="hero-btn-projects"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={handleDownloadResume}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-white hover:bg-white/10 text-gray-200 hover:text-white font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                title="Saves this premium interactive site as a clean, recruiter-friendly PDF resume"
                id="hero-btn-resume"
              >
                <Download className="w-4 h-4" />
                Print / Save Resume
              </button>

              <button
                onClick={() => scrollToSection('#contact')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-transparent border border-white/20 text-white hover:border-white font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                id="hero-btn-contact"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </button>
            </motion.div>
          </div>

          {/* Hero Right: Profile Image with Floating Effect */}
          <div className="lg:col-span-5 flex justify-center items-center" id="hero-right-container">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96"
              id="hero-profile-image-box"
            >
              {/* Spinning/pulsing neon outer rings */}
              <div className="absolute inset-0 rounded-full border border-cyan-500/25 animate-[spin_20s_linear_infinite]" />
              <div className="absolute -inset-4 rounded-full border border-indigo-500/10 animate-[spin_35s_linear_infinite_reverse]" />
              <div className="absolute -inset-8 rounded-full border border-purple-500/5 animate-pulse" />

              {/* Glowing backdrops */}
              <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-cyan-600 to-indigo-600 opacity-20 blur-3xl animate-pulse" />

              {/* The "Profile Image" Mock using advanced visual shapes & glassmorphism */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-2 rounded-full overflow-hidden bg-gradient-to-tr from-[#0b0b0b] via-[#050505] to-neutral-900 border border-white/10 shadow-2xl flex flex-col items-center justify-center text-center p-6 group cursor-pointer"
                id="hero-avatar-card"
              >
                {/* Embedded cool visual code grid background */}
                <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px]" />

                {/* Animated Inner Core */}
                <div className="relative w-36 h-36 rounded-full bg-[#050505] flex items-center justify-center border-4 border-white/5 group-hover:border-cyan-500/40 transition-all duration-500 overflow-hidden shadow-inner">
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-indigo-500/5 to-purple-500/10 animate-[pulse_3s_infinite]" />
                  <span className="text-5xl font-sans font-black tracking-tighter bg-gradient-to-r from-cyan-400 to-indigo-400 text-transparent bg-clip-text select-none">
                    GM
                  </span>
                  {/* Digital scan line */}
                  <div className="absolute left-0 top-0 w-full h-0.5 bg-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.5)] animate-[scan_4s_linear_infinite]" />
                </div>

                <div className="relative mt-6 space-y-1">
                  <h3 className="font-sans font-bold text-lg text-white tracking-tight">Gobinath M</h3>
                  <p className="font-mono text-xs text-cyan-400">gopisanthosh420@gmail.com</p>
                  <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Nandha Eng College</p>
                </div>

                {/* Micro tech indicators floating around */}
                <div className="absolute top-8 right-8 w-4 h-4 rounded bg-indigo-500/25 border border-indigo-400/50 flex items-center justify-center animate-[bounce_3s_infinite]">
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                </div>
                <div className="absolute bottom-12 left-6 w-3 h-3 rounded-full bg-cyan-500/30 animate-[pulse_2s_infinite]" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity cursor-pointer z-10" onClick={() => scrollToSection('#about')} id="scroll-down-prompt">
          <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Discover More</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5 text-cyan-400" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
