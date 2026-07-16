import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { BookOpen, Award, Briefcase, Terminal, FolderCode, GraduationCap, CheckCircle } from 'lucide-react';
import { personalInfo, educationList, statCards } from '../data';

// Map icon name strings to Lucide icon components
const iconMap: Record<string, React.ComponentType<any>> = {
  FolderCode: FolderCode,
  Award: Award,
  Briefcase: Briefcase,
  Terminal: Terminal,
};

// Simple CountUp Component using modern React
function Counter({ value, suffix = '', duration = 1500 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(countRef, { once: true, margin: '-100px 0px' });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    if (start === end) {
      setCount(end);
      return;
    }

    const stepTime = Math.max(Math.floor(duration / end), 15);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return (
    <span ref={countRef} className="font-mono text-3xl sm:text-4xl font-black text-white">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-100px 0px' });

  const strengths = [
    'Quick learner & adaptive problem solver',
    'Solid data science & machine learning foundations',
    'Responsive modern frontend web engineering',
    'Excellent collaborative and presentation skills',
    'Detail-oriented database & data analysis precision',
    'Keen interest in automated computer vision (YOLOv8)',
  ];

  return (
    <section id="about" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background visual detail */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-cyan-600/5 blur-[100px]" />
        <div className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full bg-indigo-600/5 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400"
            id="about-subtitle"
          >
            About Me
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight"
            id="about-title"
          >
            Sowing Innovation Through Code
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[1px] w-20 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto rounded-full origin-center shadow-[0_0_8px_#06b6d4]"
          />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Objective & Bio */}
          <div className="lg:col-span-7 space-y-8" id="about-bio-container">
            <div className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl backdrop-blur-md space-y-6">
              <h4 className="text-lg font-sans font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
                <span className="w-1 h-5 bg-cyan-500 rounded-full shadow-[0_0_8px_#06b6d4]" />
                Career Objective & Introduction
              </h4>
              <p className="text-gray-300 leading-relaxed font-sans text-sm sm:text-base font-light">
                {personalInfo.summary}
              </p>
              <div className="bg-white/5 p-4 border-l-4 border-indigo-500 rounded-r-lg">
                <p className="text-gray-400 italic text-sm font-sans leading-relaxed">
                  &ldquo;{personalInfo.objective}&rdquo;
                </p>
              </div>
            </div>

            {/* Strengths / Interests */}
            <div className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl backdrop-blur-md space-y-5">
              <h4 className="text-lg font-sans font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
                <span className="w-1 h-5 bg-indigo-500 rounded-full" />
                Interests & Strengths
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {strengths.map((strength, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-gray-300">
                    <CheckCircle className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                    <span className="text-sm font-sans font-light">{strength}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Stats & Education */}
          <div className="lg:col-span-5 space-y-8" id="about-stats-edu-container">
            
            {/* Statistics Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
              {statCards.map((stat, idx) => {
                const IconComponent = iconMap[stat.iconName] || Terminal;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="bg-white/5 border border-white/10 p-4 sm:p-5 rounded-2xl hover:border-white/20 hover:bg-white/10 transition-all duration-300 group flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 text-cyan-400 transition-colors">
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>
                    <div>
                      <Counter value={stat.value} suffix={stat.suffix} />
                      <p className="text-gray-400 font-sans text-xs mt-1 leading-snug font-medium uppercase tracking-wider">
                        {stat.label}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Education Timeline Block */}
            <div className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl backdrop-blur-md space-y-6">
              <h4 className="text-lg font-sans font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                Academic Background
              </h4>
              <div className="relative pl-4 border-l-2 border-white/10 space-y-6">
                {educationList.map((edu, idx) => (
                  <div key={idx} className="relative space-y-1">
                    {/* Circle timeline point */}
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_8px_#06b6d4] border border-[#050505]" />
                    <span className="text-[10px] font-mono uppercase bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded font-bold tracking-wider">
                      {edu.duration}
                    </span>
                    <h5 className="font-sans font-bold text-sm text-white pt-1 leading-snug">
                      {edu.degree}
                    </h5>
                    <p className="font-sans text-xs text-gray-400 font-light">
                      {edu.institution}
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <span className="font-mono text-[10px] text-gray-500">Result:</span>
                      <span className="font-mono text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
