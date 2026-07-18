import React from 'react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS_DATA } from '../data';
import { Award, ShieldAlert, Zap } from 'lucide-react';

export default function Achievements() {
  const lineVars = {
    hidden: { scaleY: 0 },
    visible: { 
      scaleY: 1,
      transition: { duration: 1.5, ease: 'easeInOut' }
    }
  };

  return (
    <section 
      id="achievements" 
      className="py-24 px-4 max-w-6xl mx-auto relative scroll-mt-10"
    >
      {/* Visual backgrounds */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3 flex items-center gap-2">
          <Award size={14} className="text-emerald-400" />
          Milestones &amp; Honors
        </h3>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-white">
          Awards &amp; <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">Achievements</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-500 mt-4 rounded-full" />
      </div>

      {/* Alternating Timeline */}
      <div className="relative mt-20">
        {/* Central Vertical connecting Line (Desktop only) */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-[2px] bg-emerald-500/20">
          <motion.div 
            variants={lineVars}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="absolute top-0 bottom-0 w-full bg-gradient-to-b from-emerald-400 via-amber-400 to-emerald-500 origin-top"
          />
        </div>

        {/* Central Vertical connecting Line (Mobile only, shifted left) */}
        <div className="block md:hidden absolute left-4 top-0 bottom-0 w-[2px] bg-emerald-500/20" />

        {/* Timeline Entries */}
        <div className="space-y-12 md:space-y-8 relative z-10">
          {ACHIEVEMENTS_DATA.map((ach, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <div 
                key={ach.id} 
                className={`flex flex-col md:flex-row items-stretch md:justify-between w-full relative ${
                  isLeft ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Desktop Central Anchor Node */}
                <div className="hidden md:flex absolute left-1/2 top-6 transform -translate-x-1/2 items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-[#050807] border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <Zap size={10} className="text-emerald-400 animate-pulse" />
                  </div>
                </div>

                {/* Mobile Left Anchor Node */}
                <div className="flex md:hidden absolute left-4 top-6 transform -translate-x-1/2 items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-[#050807] border-2 border-emerald-400 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                </div>

                {/* Timeline Card */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                  whileHover={{ 
                    y: -5,
                    borderColor: 'rgba(245, 158, 11, 0.4)',
                    boxShadow: '0 10px 30px -10px rgba(16, 185, 129, 0.15)'
                  }}
                  className={`w-full md:w-[45%] p-6 sm:p-8 rounded-2xl border border-white/5 bg-[#090f0d]/50 backdrop-blur-xl relative group transition-all duration-300 ml-8 md:ml-0`}
                >
                  {/* Subtle top edge orange glow for visual split */}
                  <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent group-hover:via-amber-400/60 transition-all duration-500" />

                  {/* Badge & Date Header */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    {/* Badge Icon Frame */}
                    <div className="text-2xl w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300">
                      {ach.badge}
                    </div>

                    {/* Achievement Date capsule */}
                    <span className="font-mono text-[10px] sm:text-xs text-emerald-400 font-bold px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-950/20 tracking-wider">
                      {ach.date}
                    </span>
                  </div>

                  {/* Title & description */}
                  <h4 className="text-lg sm:text-xl font-bold font-sans tracking-tight text-white mb-2 group-hover:text-amber-300 transition-colors">
                    {ach.title}
                  </h4>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                    {ach.description}
                  </p>
                </motion.div>

                {/* Empty Spacer Column for layout balancing (Desktop only) */}
                <div className="hidden md:block w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
