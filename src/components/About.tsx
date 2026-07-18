import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, MapPin, Award, Heart, ShieldAlert, Sparkles } from 'lucide-react';

export default function About() {
  const containerVars = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.15,
      },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    },
  };

  const facts = [
    {
      icon: BookOpen,
      label: 'Degree',
      value: 'B.E. Computer Science Engineering',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/5 border-emerald-500/10',
    },
    {
      icon: MapPin,
      label: 'University',
      value: 'The Maharaja Sayajirao University of Baroda (MSU Baroda)',
      color: 'text-amber-400',
      bg: 'bg-amber-500/5 border-amber-500/10',
    },
    {
      icon: Award,
      label: 'Leadership',
      value: 'President, Dev Infinity Club',
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/5 border-cyan-500/10',
    },
    {
      icon: Heart,
      label: 'Focus Areas',
      value: 'Full-Stack Apps, Systems & UX',
      color: 'text-red-400',
      bg: 'bg-red-500/5 border-red-500/10',
    },
  ];

  return (
    <section 
      id="about" 
      className="py-24 px-4 max-w-6xl mx-auto relative scroll-mt-10"
    >
      {/* Decorative light ambient backgrounds */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3 flex items-center gap-2">
          <ShieldAlert size={14} className="text-emerald-400" />
          Mission &amp; Identity
        </h3>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-white">
          About <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">Me</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-500 mt-4 rounded-full" />
      </div>

      {/* Grid Content */}
      <motion.div 
        variants={containerVars}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
      >
        {/* Left Side: Text Description */}
        <motion.div 
          variants={itemVars}
          className="lg:col-span-7 flex flex-col justify-between p-8 rounded-2xl border border-white/5 bg-[#090f0d]/50 backdrop-blur-xl shadow-2xl relative overflow-hidden group"
        >
          {/* Subtle card top glow */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent" />
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-xs text-gray-400 uppercase tracking-widest">Active Developer</span>
            </div>

            <h4 className="text-xl sm:text-2xl font-mono text-white font-medium">
              Hello, I&apos;m <span className="text-emerald-400 font-semibold">Yug Makwana</span>.
            </h4>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              I am a <strong className="text-white">B.E. Computer Science Engineering student</strong> at{' '}
              <span className="text-amber-400 font-medium">The Maharaja Sayajirao University of Baroda (MSU Baroda)</span>, 
              located in Vadodara. I am highly passionate about full-stack web development, building real-world digital 
              products, and leading collaborative tech communities on my campus.
            </p>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              To me, coding isn&apos;t just about writing syntax — it&apos;s about creating experiences. 
              Whether managing data tables in database systems or coding custom micro-interaction keyframes, 
              I strive for clean, performance-optimized execution. I enjoy solving complex structural 
              problems and converting technical requirements into elegant, tactile user interfaces.
            </p>

            <p className="text-gray-400 leading-relaxed text-sm italic">
              When I&apos;m not coding, I&apos;m leading community sessions, mentoring junior engineers, 
              or planning coding events to grow the engineering ecosystem.
            </p>
          </div>

          {/* Core Motivation Banner */}
          <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
            <span className="font-mono text-xs text-gray-500">Vadodara, Gujarat, India</span>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
              <Sparkles size={12} />
              <span>Innovating Campus Tech</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Quick Facts Panel */}
        <motion.div 
          variants={itemVars}
          className="lg:col-span-5 flex flex-col gap-4"
        >
          {facts.map((fact, idx) => {
            const Icon = fact.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVars}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`p-6 rounded-2xl border ${fact.bg} flex gap-4 items-start relative group transition-all duration-300 shadow-md`}
              >
                {/* Micro hover border highlight */}
                <div className="absolute inset-0 rounded-2xl border border-emerald-500/0 group-hover:border-emerald-500/20 transition-colors" />

                <div className={`p-3 rounded-xl bg-white/5 ${fact.color} border border-white/5 transition-transform duration-300 group-hover:scale-110`}>
                  <Icon size={20} />
                </div>

                <div>
                  <span className="block font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">
                    {fact.label}
                  </span>
                  <span className="text-white font-sans font-medium text-sm sm:text-base leading-snug">
                    {fact.value}
                  </span>
                </div>
              </motion.div>
            );
          })}
          
          {/* Embedded callout factoid */}
          <motion.div
            variants={itemVars}
            className="p-6 rounded-2xl border border-dashed border-emerald-500/20 bg-emerald-950/10 text-center"
          >
            <span className="block font-mono text-xs text-emerald-400 mb-1">CURRENTLY BUILDING</span>
            <span className="text-white text-xs">High-performance full-stack web experiences &amp; systems tools</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
