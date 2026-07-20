import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Briefcase, Calendar, MapPin, Award, BookOpen, Presentation, Terminal, Trophy } from 'lucide-react';
import { experienceList } from '../data';
import { ExperienceItem } from '../types';

// Map experience types to icons
const getExpIcon = (type: ExperienceItem['type']) => {
  switch (type) {
    case 'internship':
      return Briefcase;
    case 'workshop':
      return Presentation;
    case 'job':
      return Terminal;
    default:
      return Trophy;
  }
};

function TimelineNode({ item, index }: { item: ExperienceItem; index: number; key?: string }) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: '-100px 0px' });
  const ExpIcon = getExpIcon(item.type);
  const isLeft = index % 2 !== 0;

  return (
    <div
      ref={nodeRef}
      className={`relative flex flex-col md:flex-row items-stretch md:justify-between w-full mb-12 last:mb-0`}
      id={`experience-node-${item.id}`}
    >
      {/* Central Timeline Dot on Desktop */}
      <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 h-full flex items-start justify-center pointer-events-none z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="w-10 h-10 rounded-full bg-[#050505] border-2 border-cyan-500/80 shadow-[0_0_10px_rgba(6,182,212,0.3)] flex items-center justify-center text-cyan-400 shrink-0"
        >
          <ExpIcon className="w-4 h-4" />
        </motion.div>
      </div>

      {/* Left Column / Card Slot (Desktop only: displays item on one side, empty space on the other) */}
      <div className={`w-full md:w-[45%] pl-16 md:pl-0 ${isLeft ? 'md:text-right md:order-1' : 'md:order-2 md:opacity-0 pointer-events-none hidden md:block'}`}>
        {!isLeft && <div className="h-full" />}
        {isLeft && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md shadow-lg space-y-3 hover:border-cyan-500/30 transition-all group"
          >
            <span className="inline-flex items-center gap-1 text-[9px] font-mono uppercase bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded font-bold tracking-wider">
              <Calendar className="w-3 h-3" />
              {item.duration}
            </span>
            <h4 className="font-sans font-bold text-lg text-white group-hover:text-cyan-400 transition-colors leading-snug">
              {item.role}
            </h4>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-400 font-sans text-xs md:justify-end">
              <span className="font-semibold text-gray-300">{item.company}</span>
              <span className="hidden md:inline text-white/10">•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 shrink-0 text-gray-500" />
                {item.location}
              </span>
            </div>
            <ul className="space-y-2 pt-2 md:text-right list-none text-xs sm:text-sm text-gray-400 font-light">
              {item.bullets.map((bullet, idx) => (
                <li key={idx} className="leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>

      {/* Right Column / Card Slot */}
      <div className={`w-full md:w-[45%] pl-16 md:pl-0 ${!isLeft ? 'md:order-1' : 'md:order-2'}`}>
        {!isLeft && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md shadow-lg space-y-3 hover:border-cyan-500/30 transition-all group"
          >
            <span className="inline-flex items-center gap-1 text-[9px] font-mono uppercase bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded font-bold tracking-wider">
              <Calendar className="w-3 h-3" />
              {item.duration}
            </span>
            <h4 className="font-sans font-bold text-lg text-white group-hover:text-cyan-400 transition-colors leading-snug">
              {item.role}
            </h4>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-400 font-sans text-xs">
              <span className="font-semibold text-gray-300">{item.company}</span>
              <span className="hidden md:inline text-white/10">•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 shrink-0 text-gray-500" />
                {item.location}
              </span>
            </div>
            <ul className="space-y-2 pt-2 list-none text-xs sm:text-sm text-gray-400 font-light">
              {item.bullets.map((bullet, idx) => (
                <li key={idx} className="leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-100px 0px' });

  return (
    <section id="experience" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 rounded-full bg-cyan-600/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400"
            id="experience-subtitle"
          >
            Journey
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight"
            id="experience-title"
          >
            Work Experience & Timeline
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[1px] w-20 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto rounded-full origin-center shadow-[0_0_8px_#06b6d4]"
          />
        </div>

        {/* Vertical Timeline container */}
        <div className="relative max-w-4xl mx-auto" id="experience-timeline-container">
          {/* Timeline Vertical Axis Bar */}
          <div className="absolute left-11 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500 to-white/5" />

          {/* Timeline Nodes */}
          <div className="space-y-2">
            {experienceList.map((item, index) => (
              <TimelineNode key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* Extra Publications & Workshops List */}
        <div className="mt-20 max-w-4xl mx-auto bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl backdrop-blur-md space-y-6" id="experience-achievements-box">
          <h4 className="text-base sm:text-lg font-sans font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
            <Trophy className="w-5 h-5 text-cyan-400 shrink-0 shadow-[0_0_8px_#06b6d4]" />
            Co-curricular Certifications & Achievements
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#050505] p-4 rounded-xl border border-white/5 space-y-2">
              <h5 className="text-xs font-mono text-cyan-400 uppercase font-bold tracking-wider">Technical Workshop</h5>
              <p className="font-sans font-semibold text-sm text-gray-200">Cyber Security Workshop</p>
              <p className="font-sans text-xs text-gray-400 font-light">Participated at KPR Institute of Engineering and Technology, Coimbatore.</p>
            </div>
            <div className="bg-[#050505] p-4 rounded-xl border border-white/5 space-y-2">
              <h5 className="text-xs font-mono text-cyan-400 uppercase font-bold tracking-wider">Innovation Pitch</h5>
              <p className="font-sans font-semibold text-sm text-gray-200">Nandha Innovation Day '26</p>
              <p className="font-sans text-xs text-gray-400 font-light">Presented "Email Spam Detection Using Machine Learning" and earned academic feedback.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
