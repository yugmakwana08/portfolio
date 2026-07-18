import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '../data';
import { Calendar, Shield, Sparkles, Network } from 'lucide-react';

export default function Experience() {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    },
  };

  return (
    <section 
      id="experience" 
      className="py-24 px-4 max-w-5xl mx-auto relative scroll-mt-10"
    >
      {/* Glow effects */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3 flex items-center gap-2">
          <Calendar size={14} className="text-emerald-400" />
          Professional Journey
        </h3>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-white">
          Leadership &amp; <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">Experience</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-500 mt-4 rounded-full" />
      </div>

      {/* Timeline Layout */}
      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="relative border-l border-emerald-500/20 pl-6 sm:pl-10 space-y-12 ml-4 sm:ml-8"
      >
        {/* Connection Pulse dot on very top of line */}
        <div className="absolute top-0 left-[-5px] w-2 h-2 rounded-full bg-emerald-400" />

        {EXPERIENCE_DATA.map((exp, idx) => {
          return (
            <motion.div 
              key={exp.id} 
              variants={itemVars}
              className="relative"
            >
              {/* Timeline Bullet Anchor */}
              <div className="absolute left-[-31px] sm:left-[-51px] top-1.5 w-10 h-10 rounded-full bg-[#050807] border-2 border-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group">
                <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-emerald-400 to-amber-300 animate-pulse" />
              </div>

              {/* Glassmorphic Stacked Experience Panel */}
              <motion.div
                whileHover={{ 
                  y: -4,
                  borderColor: 'rgba(16, 185, 129, 0.45)',
                  boxShadow: '0 0 25px rgba(16, 185, 129, 0.15)'
                }}
                className="p-6 sm:p-8 rounded-2xl border border-white/5 bg-[#090f0d]/50 backdrop-blur-xl relative overflow-hidden transition-all duration-300"
              >
                {/* Horizontal progress highlight at top of card */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500/20 via-emerald-400/50 to-transparent" />

                {/* Role header details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    {/* Organization Tag */}
                    <div className="flex items-center gap-2 mb-2">
                      <Network size={14} className="text-emerald-400" />
                      <span className="font-mono text-xs uppercase tracking-widest text-emerald-400 font-bold">
                        {exp.organization}
                      </span>
                    </div>
                    {/* Role Title */}
                    <h4 className="text-xl sm:text-2xl font-sans font-black tracking-tight text-white">
                      {exp.role}
                    </h4>
                  </div>

                  {/* Duration Capsule */}
                  <div className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 font-mono text-[10px] sm:text-xs text-gray-300">
                    <Calendar size={12} className="text-amber-400" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-3.5 mb-6">
                  {exp.responsibilities.map((resp, bulletIdx) => (
                    <li key={bulletIdx} className="flex gap-3 items-start text-gray-300 text-sm leading-relaxed">
                      <div className="p-1 mt-1 rounded-md bg-emerald-500/10 text-emerald-400">
                        <Sparkles size={10} />
                      </div>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {/* Skill tags used */}
                <div className="pt-5 border-t border-white/5">
                  <span className="block font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-3">
                    Core Skills Demonstrated
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {exp.skillsUsed.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md border border-emerald-500/10 bg-emerald-950/20 text-emerald-300 font-mono text-[10px] tracking-wider"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
