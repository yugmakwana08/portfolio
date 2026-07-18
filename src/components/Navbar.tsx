import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Code, Terminal, Award, User, Briefcase, Mail, Cpu } from 'lucide-react';

const navLinks = [
  { label: 'Home', target: '#home', icon: Terminal },
  { label: 'About', target: '#about', icon: User },
  { label: 'Skills', target: '#skills', icon: Cpu },
  { label: 'Experience', target: '#experience', icon: Briefcase },
  { label: 'Projects', target: '#projects', icon: Code },
  { label: 'Awards', target: '#achievements', icon: Award },
  { label: 'Contact', target: '#contact', icon: Mail },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    // Intersection Observer for Active Link
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Center-focused trigger
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach((link) => {
      const el = document.querySelector(link.target);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(target);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
      setActiveSection(target);
    }
  };

  return (
    <div className="fixed top-0 inset-x-0 z-40 px-4 transition-all duration-300 pointer-events-none">
      <div className="max-w-7xl mx-auto flex justify-center py-4">
        {/* Floating Glassmorphic Pill */}
        <motion.nav
          id="navbar-pill"
          initial={{ y: -100, opacity: 0 }}
          animate={{ 
            y: 0, 
            opacity: 1,
            width: isScrolled ? 'auto' : '100%',
            maxWidth: isScrolled ? '650px' : '100%'
          }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className={`pointer-events-auto flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 backdrop-blur-xl border border-emerald-500/15 shadow-2xl bg-[#090f0d]/70 ${
            isScrolled 
              ? 'shadow-emerald-500/5 border-emerald-500/30 py-2.5 mx-auto' 
              : 'border-white/5'
          }`}
        >
          {/* Logo / Monogram */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2 text-white font-mono font-bold tracking-wider mr-6 group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-amber-500 flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:rotate-12 transition-transform duration-300">
              <span className="text-[#050807] font-sans font-black text-sm">YM</span>
            </div>
            <span className="hidden sm:inline-block text-xs bg-gradient-to-r from-emerald-400 to-amber-300 bg-clip-text text-transparent opacity-80 group-hover:opacity-100 transition-opacity">
              YUG MAKWANA
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.target;
              return (
                <a
                  key={link.target}
                  href={link.target}
                  onClick={(e) => handleLinkClick(e, link.target)}
                  className={`relative px-4 py-1.5 text-xs font-mono font-medium uppercase tracking-widest transition-colors duration-300 ${
                    isActive ? 'text-emerald-300 font-bold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navUnderlay"
                      className="absolute inset-0 bg-emerald-500/10 border-b-2 border-emerald-400 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 text-gray-400 hover:text-emerald-400 md:hidden focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Drawer (Glassmorphic panel overlay) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 p-6 rounded-2xl border border-emerald-500/20 bg-[#090f0d]/95 backdrop-blur-2xl shadow-3xl pointer-events-auto md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.target;
                const IconComponent = link.icon;
                return (
                  <a
                    key={link.target}
                    href={link.target}
                    onClick={(e) => handleLinkClick(e, link.target)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                      isActive 
                        ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300 font-bold' 
                        : 'border-white/5 text-gray-300 hover:bg-white/5'
                    }`}
                  >
                    <IconComponent size={16} className={isActive ? 'text-emerald-400' : 'text-gray-400'} />
                    <span className="font-mono text-sm tracking-wider uppercase">{link.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
