import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import { ProjectItem } from '../types';
import { ExternalLink, Github, Code, Play, Sparkles, X, Heart, Star, CheckCircle, Flame } from 'lucide-react';

export default function Projects() {
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);

  // States for DripBoys Interactive Quiz
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [quizResult, setQuizResult] = useState<string | null>(null);

  // States for Sparks swipe demo
  const [swipeCount, setSwipeCount] = useState(0);
  const [currentSwipeProfile, setCurrentSwipeProfile] = useState(0);
  const [isMatch, setIsMatch] = useState(false);

  const swipeProfiles = [
    { name: 'Aanya, 20', bio: 'Full stack lover & coffee connoisseur. Let\'s build bugs together.', tags: ['React', 'Coffee', 'MSU'], image: 'from-pink-500/30 to-rose-950/40' },
    { name: 'Kavya, 21', bio: 'UI designer. I can align your divs if you align my heart.', tags: ['Figma', 'CSS', 'Baroda'], image: 'from-emerald-500/30 to-teal-950/40' },
    { name: 'Dev, 22', bio: 'SysAdmin. I promise 99.9% uptime in our relationship.', tags: ['Linux', 'Docker', 'Vimarsh'], image: 'from-blue-500/30 to-indigo-950/40' },
  ];

  const quizQuestions = [
    {
      q: 'What is your primary streetwear aesthetic?',
      options: ['Minimalist Noir (Black & Whites)', 'Cyberpunk Techwear (Straps, Neon)', 'Retro Oversized (90s vibes, Baggies)'],
    },
    {
      q: 'Select your signature accessory:',
      options: ['Tactical Chest Rig', 'Silver Chain + Beanie', 'Banded Cargo Straps'],
    }
  ];

  const handleQuizAnswer = (option: string) => {
    const nextAnswers = [...quizAnswers, option];
    setQuizAnswers(nextAnswers);
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      // Calculate a recommendation based on choices
      if (nextAnswers[0].includes('Noir')) {
        setQuizResult('The Midnight Obsidian Outfit (Monochrome Heavy Hoodie + Cyber Cargoes)');
      } else if (nextAnswers[0].includes('Cyberpunk')) {
        setQuizResult('The Emerald Neon Techwear set (Reflective windbreaker, strap harness, tech pants)');
      } else {
        setQuizResult('Classic Vintage Sand Oversized tee paired with relaxed beige heavy denim');
      }
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setQuizResult(null);
  };

  const handleSwipe = (direction: 'like' | 'nope') => {
    if (direction === 'like' && Math.random() > 0.3) {
      setIsMatch(true);
    } else {
      if (currentSwipeProfile < swipeProfiles.length - 1) {
        setCurrentSwipeProfile(currentSwipeProfile + 1);
      } else {
        // Loop back
        setCurrentSwipeProfile(0);
      }
    }
  };

  const resetSwipeDemo = () => {
    setCurrentSwipeProfile(0);
    setIsMatch(false);
    setSwipeCount(0);
  };

  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVars = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    },
  };

  return (
    <section 
      id="projects" 
      className="py-24 px-4 max-w-6xl mx-auto relative scroll-mt-10"
    >
      {/* Decorative ambient background meshes */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3 flex items-center gap-2">
          <Code size={14} className="text-emerald-400" />
          Creative Lab
        </h3>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-white">
          Featured <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">Projects</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-500 mt-4 rounded-full" />
      </div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {PROJECTS_DATA.map((proj) => {
          return (
            <motion.div
              key={proj.id}
              variants={cardVars}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/5 bg-[#090f0d]/50 backdrop-blur-xl overflow-hidden transition-all duration-500 shadow-xl"
            >
              {/* Overlay link accent */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500/20 to-transparent group-hover:from-emerald-400 group-hover:to-amber-400 transition-all duration-500" />

              {/* Project Card Image/Mockup area */}
              <div className={`h-48 bg-gradient-to-br ${proj.imageAccent} flex flex-col justify-center items-center p-6 relative overflow-hidden border-b border-white/5`}>
                {/* Background moving ambient shapes */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none" />
                
                {/* Center visual monogram representation */}
                <motion.div 
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-16 h-16 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center backdrop-blur-md shadow-inner transition-all duration-300 group-hover:border-emerald-500/30 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                >
                  <span className="font-mono text-2xl font-black text-white group-hover:text-emerald-400 transition-colors">
                    {proj.title.substring(0, 2).toUpperCase()}
                  </span>
                </motion.div>

                {/* Tags on mockup overlay */}
                <span className="absolute top-3 right-3 font-mono text-[9px] px-2 py-0.5 rounded-full bg-black/40 border border-white/5 text-gray-400 tracking-wider">
                  {proj.category}
                </span>
              </div>

              {/* Content Panel */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-bold font-sans tracking-tight text-white mb-2 group-hover:text-emerald-300 transition-colors">
                    {proj.title}
                  </h4>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4">
                    {proj.description}
                  </p>
                  
                  {/* Detailed expandable paragraph */}
                  <p className="text-gray-500 text-[11px] leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                    {proj.details}
                  </p>
                </div>

                {/* Tech tags list */}
                <div className="mt-5 pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proj.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-white/5 border border-white/5 font-mono text-[9px] text-gray-400 tracking-wide"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-2">
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg border border-white/5 bg-white/5 hover:border-emerald-500/30 hover:text-emerald-400 transition-colors text-gray-400"
                        title="GitHub Codebase"
                      >
                        <Github size={14} />
                      </a>
                    </div>

                    {/* Majestic Easter Egg Launcher Button */}
                    {(proj.id === 'proj-1' || proj.id === 'proj-2') && (
                      <button
                        onClick={() => setSelectedDemo(proj.id)}
                        className="px-3.5 py-1.5 rounded-lg border border-emerald-500/20 bg-emerald-950/20 hover:bg-emerald-500 hover:text-black font-mono text-[10px] uppercase font-bold tracking-widest text-emerald-300 flex items-center gap-1.5 transition-all duration-300 shadow-md hover:shadow-emerald-500/20"
                      >
                        <Play size={10} />
                        <span>Interactive Demo</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Dynamic Popups for Interactive Playgrounds */}
      <AnimatePresence>
        {selectedDemo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDemo(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-md rounded-2xl border border-emerald-500/30 bg-[#070d0b] shadow-2xl p-6 sm:p-8 z-10 overflow-hidden"
            >
              {/* Glowing point of reference */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setSelectedDemo(null)}
                className="absolute top-4 right-4 p-2 rounded-lg border border-white/5 bg-white/5 text-gray-400 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>

              {/* DripBoys Quiz Content */}
              {selectedDemo === 'proj-1' && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={16} className="text-emerald-400" />
                    <span className="font-mono text-xs uppercase tracking-widest text-emerald-400 font-bold">
                      DripBoys Outfit Quiz
                    </span>
                  </div>

                  {!quizResult ? (
                    <div>
                      <h4 className="text-lg font-bold text-white mb-6">
                        {quizQuestions[quizStep].q}
                      </h4>
                      <div className="space-y-3">
                        {quizQuestions[quizStep].options.map((option) => (
                          <button
                            key={option}
                            onClick={() => handleQuizAnswer(option)}
                            className="w-full text-left p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-emerald-500/10 hover:border-emerald-500/40 text-gray-300 hover:text-white text-sm transition-all"
                          >
                            {option}
                          </button>
                        ))}
                      </div>

                      {/* Step Indicator */}
                      <div className="mt-6 flex justify-between items-center text-xs text-gray-500 font-mono">
                        <span>Step {quizStep + 1} of {quizQuestions.length}</span>
                        <div className="flex gap-1.5">
                          {quizQuestions.map((_, idx) => (
                            <div 
                              key={idx} 
                              className={`w-2 h-2 rounded-full ${idx === quizStep ? 'bg-emerald-400' : 'bg-white/10'}`} 
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
                        <CheckCircle size={32} />
                      </div>
                      <span className="block font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                        Style Quiz Match:
                      </span>
                      <h5 className="text-xl font-bold text-white mb-4 leading-snug px-2">
                        {quizResult}
                      </h5>
                      <p className="text-gray-400 text-xs px-4 mb-6">
                        This styled combination is recommended based on your preferences for streetwear fits.
                      </p>
                      
                      <div className="flex gap-3 justify-center">
                        <button
                          onClick={resetQuiz}
                          className="px-4 py-2 rounded-xl border border-white/5 bg-white/5 text-gray-300 font-mono text-xs hover:text-white transition-colors"
                        >
                          Try Again
                        </button>
                        <button
                          onClick={() => setSelectedDemo(null)}
                          className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-mono text-xs font-bold hover:bg-emerald-400 transition-colors"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Sparks Cardswiper Content */}
              {selectedDemo === 'proj-2' && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Flame size={16} className="text-amber-500" />
                    <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-bold">
                      Sparks Swipe Matcher
                    </span>
                  </div>

                  {!isMatch ? (
                    <div>
                      {/* Swipe Card Frame */}
                      <motion.div
                        key={currentSwipeProfile}
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={`h-64 rounded-2xl bg-gradient-to-b ${swipeProfiles[currentSwipeProfile].image} p-6 flex flex-col justify-end border border-white/5 shadow-inner relative overflow-hidden mb-6`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />
                        <div className="relative z-10">
                          <h4 className="text-lg font-black text-white mb-1">
                            {swipeProfiles[currentSwipeProfile].name}
                          </h4>
                          <p className="text-gray-300 text-xs leading-relaxed mb-3 line-clamp-2">
                            {swipeProfiles[currentSwipeProfile].bio}
                          </p>
                          <div className="flex gap-1">
                            {swipeProfiles[currentSwipeProfile].tags.map((t) => (
                              <span key={t} className="px-2 py-0.5 rounded bg-black/40 text-[9px] font-mono text-gray-300 uppercase">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>

                      {/* Swiping Controllers */}
                      <div className="flex justify-center gap-6">
                        <button
                          onClick={() => handleSwipe('nope')}
                          className="w-12 h-12 rounded-full border border-red-500/20 bg-red-950/20 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-md hover:scale-110 active:scale-95"
                          title="Nope"
                        >
                          <X size={20} />
                        </button>
                        <button
                          onClick={() => handleSwipe('like')}
                          className="w-12 h-12 rounded-full border border-emerald-500/20 bg-emerald-950/20 text-emerald-400 flex items-center justify-center hover:bg-emerald-500 hover:text-black transition-all shadow-md hover:scale-110 active:scale-95"
                          title="Like / Swipe Right"
                        >
                          <Heart size={20} />
                        </button>
                      </div>

                      <p className="text-[10px] font-mono text-gray-500 text-center mt-6">
                        Tip: Swipe right (Heart) to try matching!
                      </p>
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto mb-6 border border-amber-500/20 animate-bounce">
                        <Heart size={32} />
                      </div>
                      <span className="block font-mono text-xs text-amber-400 uppercase tracking-widest mb-1 font-bold">
                        IT&apos;S A MUTUAL MATCH!
                      </span>
                      <h4 className="text-xl font-black text-white mb-3">
                        Connected on Sparks
                      </h4>
                      <p className="text-gray-400 text-xs leading-relaxed px-4 mb-6">
                        Excellent! Both you and {swipeProfiles[currentSwipeProfile].name.split(',')[0]} swiped right on each other.
                      </p>
                      
                      <div className="flex gap-3 justify-center">
                        <button
                          onClick={resetSwipeDemo}
                          className="px-4 py-2 rounded-xl border border-white/5 bg-white/5 text-gray-300 font-mono text-xs hover:text-white transition-colors"
                        >
                          Reset Demo
                        </button>
                        <button
                          onClick={() => setSelectedDemo(null)}
                          className="px-4 py-2 rounded-xl bg-amber-500 text-black font-mono text-xs font-bold hover:bg-amber-400 transition-colors"
                        >
                          Close Playground
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
