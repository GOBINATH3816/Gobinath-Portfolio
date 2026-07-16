import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Cpu, Code, Database, Terminal, Settings } from 'lucide-react';
import { skillsData } from '../data';

const categoryIconMap: Record<string, React.ComponentType<any>> = {
  'Programming Languages': Code,
  'Web Development': Terminal,
  'AI & Machine Learning': Cpu,
  'Databases & Tools': Database,
};

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-100px 0px' });

  return (
    <section id="skills" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background visual detail */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-1/2 left-1/3 w-96 h-96 rounded-full bg-indigo-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400"
            id="skills-subtitle"
          >
            Capabilities
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight"
            id="skills-title"
          >
            Technical Stack & Expertise
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[1px] w-20 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto rounded-full origin-center shadow-[0_0_8px_#06b6d4]"
          />
        </div>

        {/* Categories Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="skills-categories-grid">
          {skillsData.map((category, catIdx) => {
            const IconComponent = categoryIconMap[category.title] || Settings;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: catIdx * 0.1 }}
                className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl hover:border-white/20 hover:bg-white/10 transition-all duration-300 backdrop-blur-md group"
                id={`skills-category-${catIdx}`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                  <div className="p-2 bg-gradient-to-tr from-cyan-500/10 to-indigo-500/10 rounded-xl text-cyan-400 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h4 className="font-sans font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">
                    {category.title}
                  </h4>
                </div>

                {/* Individual Progress Bars */}
                <div className="space-y-6">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-sans font-medium text-gray-200">
                          {skill.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[9px] uppercase tracking-wider bg-white/5 border border-white/5 px-2 py-0.5 rounded text-gray-400 font-bold">
                            {skill.level}
                          </span>
                          <span className="font-mono text-xs font-bold text-cyan-400">
                            {skill.percentage}%
                          </span>
                        </div>
                      </div>

                      {/* Bar Container */}
                      <div className="h-[3px] w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.percentage}%` } : {}}
                          transition={{ duration: 1, delay: 0.2 + skillIdx * 0.05 }}
                          className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-full shadow-[0_0_10px_#06b6d4]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Decorative Info */}
        <div className="mt-12 text-center" id="skills-bottom-info">
          <p className="text-gray-500 font-mono text-xs">
            🛠️ LEVERAGING MODERN TOOLS & TECHNOLOGIES TO DELIVER PERFORMANT AND SCALABLE SOFTWARE MODELS.
          </p>
        </div>

      </div>
    </section>
  );
}
