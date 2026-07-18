import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Github, Linkedin, Terminal, Sparkles } from 'lucide-react';

export default function Hero() {
  // Letters of the name for staggered animation
  const nameArray = Array.from("Yug Makwana");

  // Animations configuration
  const containerVars = {
    before: {},
    after: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      }
    }
  };

  const letterVars = {
    before: { opacity: 0, y: 50, scale: 0.8, filter: 'blur(10px)' },
    after: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      }
    }
  };

  const fadeUpVars = {
    before: { opacity: 0, y: 25 },
    after: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Custom cubic-bezier for a smooth deceleration feel
        delay: 1.2
      }
    }
  };

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-4 overflow-hidden pt-20"
    >
      {/* Decorative center radial background spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-500/10 to-amber-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Hero Content Frame */}
      <div className="max-w-4xl mx-auto text-center z-10 flex flex-col items-center">
        {/* Modern floating tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-950/20 backdrop-blur-md text-emerald-400 font-mono text-[10px] sm:text-xs uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
        >
          <Sparkles size={12} className="animate-pulse" />
          <span>Computer Science Engineering Student</span>
        </motion.div>

        {/* Cinematic Name: Staggered spring letter-reveal */}
        <motion.h1 
          variants={containerVars}
          initial="before"
          animate="after"
          className="text-5xl sm:text-7xl md:text-8xl font-sans font-black tracking-tight mb-4 select-none"
        >
          {nameArray.map((letter, i) => (
            <motion.span
              key={i}
              variants={letterVars}
              className={`inline-block ${
                letter === ' ' ? 'mr-4 sm:mr-6' : 'bg-gradient-to-b from-white via-white to-gray-400 bg-clip-text text-transparent hover:text-emerald-400 transition-colors duration-200 cursor-default'
              }`}
            >
              {letter}
            </motion.span>
          ))}
        </motion.h1>

        {/* Role Subtitle with beautiful text glow gradient */}
        <motion.div
          variants={fadeUpVars}
          initial="before"
          animate="after"
          className="flex flex-col items-center"
        >
          <h2 className="text-lg sm:text-2xl font-mono text-gray-300 tracking-wide max-w-2xl mb-8 leading-relaxed">
            Crafting high-performance{' '}
            <span className="text-emerald-400 font-bold drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]">
              full-stack applications
            </span>{' '}
            and leading{' '}
            <span className="text-amber-400 font-bold drop-shadow-[0_0_8px_rgba(245,158,11,0.3)]">
              tech communities
            </span>.
          </h2>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {/* View Projects CTA with vibrant double gradient hover glow */}
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="relative px-8 py-3.5 rounded-xl font-mono text-xs font-bold uppercase tracking-widest overflow-hidden group shadow-lg transition-all duration-300"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-500 to-emerald-700 transition-transform duration-300 group-hover:scale-105" />
              {/* Inner ambient flare */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-amber-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen" />
              <span className="relative z-10 text-[#050807] flex items-center gap-2">
                View Projects
                <Terminal size={14} />
              </span>
              {/* Box shadow glow */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_25px_rgba(16,185,129,0.6)] pointer-events-none" />
            </a>

            {/* Contact CTA */}
            <a
              href="#contact"
              onClick={handleScrollToContact}
              className="relative px-8 py-3.5 rounded-xl font-mono text-xs font-bold uppercase tracking-widest overflow-hidden group border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-emerald-500/40 transition-all duration-300"
            >
              <span className="relative z-10 text-white flex items-center gap-2">
                Get In Touch
              </span>
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_20px_rgba(16,185,129,0.15)] pointer-events-none" />
            </a>
          </div>

          {/* Social Micro-links */}
          <div className="flex gap-4 items-center opacity-60 hover:opacity-100 transition-opacity">
            <a 
              href="https://github.com/yugmakwana081207" 
              target="_blank" 
              rel="noreferrer"
              className="p-2 rounded-full border border-white/5 bg-white/5 hover:border-emerald-500/30 hover:text-emerald-400 transition-colors"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a 
              href="https://linkedin.com/in/yugmakwana081207" 
              target="_blank" 
              rel="noreferrer"
              className="p-2 rounded-full border border-white/5 bg-white/5 hover:border-emerald-500/30 hover:text-emerald-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-[10px] font-mono tracking-widest uppercase"
      >
        <span>Scroll down</span>
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-5 h-8 rounded-full border border-gray-600 flex justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-emerald-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
