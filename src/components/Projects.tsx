import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Github, ExternalLink, Filter, Code2, FolderGit2 } from 'lucide-react';
import { projectsList } from '../data';
import { Project } from '../types';

// Simple interactive 3D Tilt Card component
function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    
    // Max 10 degrees rotation
    const rx = ((centerY - y) / centerY) * 10;
    const ry = ((x - centerX) / centerX) * 10;
    
    setRotateX(rx);
    setRotateY(ry);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: 'transform 0.1s ease-out',
      }}
      className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/5 transition-colors duration-300 flex flex-col h-full group"
    >
      {/* Project Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-black">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Semi-transparent category badge */}
        <span className="absolute top-3 left-3 bg-[#050505]/95 backdrop-blur-md text-[9px] font-mono tracking-wider text-cyan-400 border border-white/10 px-2 py-1 rounded-md uppercase font-bold">
          {project.category === 'ml' ? 'AI / ML' : 'Web Dev'}
        </span>
      </div>

      {/* Project Content */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h4 className="font-sans font-bold text-lg text-white group-hover:text-cyan-400 transition-colors leading-snug">
            {project.title}
          </h4>
          <p className="text-gray-400 font-sans text-xs sm:text-sm leading-relaxed line-clamp-3 font-light">
            {project.description}
          </p>
        </div>

        {/* Tech Badges */}
        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[9px] font-mono bg-[#050505] text-gray-400 border border-white/10 px-2 py-0.5 rounded uppercase font-bold tracking-wider"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-white transition-colors"
              title="View Source on GitHub"
            >
              <Github className="w-4 h-4" />
              <span>Source</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors font-bold uppercase tracking-wider"
                title="View Live Demo"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'web' | 'ml'>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-100px 0px' });

  const filteredProjects = projectsList.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  return (
    <section id="projects" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background visual detail */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-cyan-600/5 blur-[100px]" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-purple-600/5 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400"
            id="projects-subtitle"
          >
            My Work
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight"
            id="projects-title"
          >
            Featured Engineering Projects
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[1px] w-20 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto rounded-full origin-center shadow-[0_0_8px_#06b6d4]"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12" id="projects-filter-tabs">
          <div className="inline-flex bg-[#050505] p-1.5 rounded-xl border border-white/10">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'web', label: 'Web Apps' },
              { id: 'ml', label: 'AI & Machine Learning' },
            ].map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as any)}
                  className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-[0.1em] transition-all font-sans relative ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
                  }`}
                  id={`project-tab-${tab.id}`}
                >
                  <span className="relative z-10">{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-lg shadow-md shadow-cyan-500/10"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid with Exit/Enter animations */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
          id="projects-list-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Callout */}
        <div className="mt-16 text-center" id="projects-bottom-cta">
          <p className="text-gray-400 font-sans text-sm font-light">
            Interested in the core code or custom forks? Explore all my public code repositories on{' '}
            <a
              href="https://github.com/GOBINATH3816"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 font-bold uppercase tracking-wider text-xs hover:underline inline-flex items-center gap-1"
            >
              GitHub <FolderGit2 className="w-4 h-4 inline" />
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
