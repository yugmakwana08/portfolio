import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS_DATA } from '../data';
import { Skill } from '../types';
import * as Icons from 'lucide-react';

const categories: Array<Skill['category']> = ['Languages', 'Frontend', 'Backend/Other', 'Tools'];

// Dynamically select Lucide icon or fallback
const SkillIcon = ({ iconName, className }: { iconName: string; className?: string }) => {
  // Map icons safely to prevent errors
  const IconComponent = (Icons as any)[iconName] || Icons.Cpu;
  return <IconComponent className={className} size={18} />;
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<Skill['category'] | 'All'>('All');

  // Filter skills based on chosen category tab
  const filteredSkills = SKILLS_DATA.filter(
    (skill) => selectedCategory === 'All' || skill.category === selectedCategory
  );

  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVars = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', stiffness: 200, damping: 18 }
    },
  };

  return (
    <section 
      id="skills" 
      className="py-24 px-4 max-w-6xl mx-auto relative scroll-mt-10"
    >
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3 flex items-center gap-2">
          <Icons.Cpu size={14} className="text-emerald-400" />
          Technical Arsenal
        </h3>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-white">
          Skills &amp; <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">Tech Stack</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-500 mt-4 rounded-full" />
      </div>

      {/* Category Tabs / Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-5 py-2 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-widest border transition-all duration-300 ${
            selectedCategory === 'All'
              ? 'bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
              : 'bg-[#090f0d]/40 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
          }`}
        >
          All Tech
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-widest border transition-all duration-300 ${
              selectedCategory === cat
                ? 'bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                : 'bg-[#090f0d]/40 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Staggered Grid */}
      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
      >
        {filteredSkills.map((skill) => (
          <motion.div
            key={skill.name}
            variants={cardVars}
            whileHover={{ 
              y: -5,
              scale: 1.02,
              boxShadow: '0 10px 25px -5px rgba(16, 185, 129, 0.15), 0 8px 10px -6px rgba(245, 158, 11, 0.1)'
            }}
            className="p-5 rounded-2xl border border-white/5 bg-[#090f0d]/40 backdrop-blur-xl relative overflow-hidden group transition-all duration-300"
          >
            {/* Corner glowing point */}
            <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-emerald-500/10 via-transparent to-transparent group-hover:from-emerald-400/20 transition-all pointer-events-none" />
            
            {/* Inner bottom progress line for visual accent */}
            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500/30 to-amber-500/30 group-hover:from-emerald-400 group-hover:to-amber-400 transition-all duration-300" />

            <div className="flex flex-col gap-3">
              {/* Icon Frame */}
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 text-emerald-400 group-hover:text-amber-400 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                <SkillIcon iconName={skill.icon} />
              </div>

              {/* Title & category tag */}
              <div>
                <span className="block text-white font-sans font-semibold text-sm sm:text-base tracking-wide group-hover:text-emerald-300 transition-colors">
                  {skill.name}
                </span>
                <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">
                  {skill.category}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Decorative prompt badge */}
      <div className="mt-16 text-center">
        <p className="font-mono text-xs text-gray-500 max-w-xl mx-auto italic">
          💡 Built with highly scalable principles of architecture &amp; beautiful modular design.
        </p>
      </div>
    </section>
  );
}
