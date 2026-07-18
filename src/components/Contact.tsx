import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Github, Linkedin, Send, Sparkles, AlertCircle, CheckCircle, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 3000);
      return;
    }

    setFormStatus('loading');

    // Simulate API request network latency
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      // Reset after some time
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1800);
  };

  return (
    <section 
      id="contact" 
      className="py-24 px-4 max-w-6xl mx-auto relative scroll-mt-10"
    >
      {/* Visual background lights */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3 flex items-center gap-2">
          <Mail size={14} className="text-emerald-400" />
          Collaboration Portal
        </h3>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-white">
          Get In <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">Touch</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-500 mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Form Card */}
        <div className="lg:col-span-7 p-8 rounded-2xl border border-white/5 bg-[#090f0d]/50 backdrop-blur-xl relative overflow-hidden shadow-2xl">
          {/* Top highlight gradient line */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />

          {formStatus === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={32} />
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">Message Sent!</h4>
              <p className="text-gray-400 text-sm max-w-sm mx-auto mb-8">
                Thank you for reaching out, Yug. I will review your message and reply as soon as possible.
              </p>
              <button
                onClick={() => setFormStatus('idle')}
                className="px-6 py-2.5 rounded-xl border border-white/5 bg-white/5 font-mono text-xs text-gray-300 hover:text-white transition-colors"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block font-mono text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest">
                    Your Name <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="E.g. John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-black/40 text-white placeholder-gray-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 outline-none transition-all duration-300 text-sm"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block font-mono text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest">
                    Your Email <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="E.g. john@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-black/40 text-white placeholder-gray-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 outline-none transition-all duration-300 text-sm"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="block font-mono text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="E.g. Project Collaboration Proposal"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-white/5 bg-black/40 text-white placeholder-gray-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 outline-none transition-all duration-300 text-sm"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="block font-mono text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest">
                  Your Message <span className="text-emerald-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="How can we help build your next system?"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-white/5 bg-black/40 text-white placeholder-gray-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 outline-none transition-all duration-300 text-sm resize-none"
                />
              </div>

              {/* Error Callout */}
              <AnimatePresence>
                {formStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex gap-3 items-center text-red-400 text-xs"
                  >
                    <AlertCircle size={16} />
                    <span>Please fill in all required fields marked with *</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit button */}
              <button
                type="submit"
                disabled={formStatus === 'loading'}
                className="w-full relative py-3.5 rounded-xl font-mono text-xs font-bold uppercase tracking-widest overflow-hidden group shadow-lg transition-all duration-300 bg-gradient-to-r from-emerald-500 to-emerald-600 text-black hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {formStatus === 'loading' ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={12} />
                    </>
                  )}
                </span>
                {/* Glow underlay */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_20px_rgba(16,185,129,0.5)] pointer-events-none" />
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Cards & Social Links */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Info Card */}
          <div className="p-8 rounded-2xl border border-white/5 bg-[#090f0d]/40 backdrop-blur-xl space-y-6 relative overflow-hidden">
            <h4 className="text-lg font-bold text-white font-sans tracking-tight flex items-center gap-2">
              <Sparkles size={16} className="text-amber-400" />
              Let&apos;s Build Something!
            </h4>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Whether you are an industry recruiter looking for qualified interns, a peer engineer wanting to build a custom tool, or a community speaker wishing to address the Dev Infinity Club, feel free to drop me a line!
            </p>

            <div className="space-y-4 pt-4 border-t border-white/5 font-mono text-xs">
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin size={14} className="text-emerald-400" />
                <span>Vadodara, Gujarat, India</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail size={14} className="text-amber-400" />
                <span>yugmakwana081207@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Social circular buttons */}
          <div className="p-8 rounded-2xl border border-white/5 bg-[#090f0d]/40 backdrop-blur-xl">
            <span className="block font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-6">
              Connect Across Networks
            </span>

            <div className="flex gap-4">
              {/* GitHub */}
              <a
                href="https://github.com/yugmakwana081207"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full border border-white/5 bg-white/5 hover:border-emerald-500/40 text-gray-400 hover:text-emerald-400 flex items-center justify-center transition-all duration-300 hover:scale-110 relative group"
                title="GitHub"
              >
                <Github size={20} />
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_15px_rgba(16,185,129,0.3)] pointer-events-none" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/yugmakwana081207"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full border border-white/5 bg-white/5 hover:border-emerald-500/40 text-gray-400 hover:text-emerald-400 flex items-center justify-center transition-all duration-300 hover:scale-110 relative group"
                title="LinkedIn"
              >
                <Linkedin size={20} />
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_15px_rgba(16,185,129,0.3)] pointer-events-none" />
              </a>

              {/* Email link */}
              <a
                href="mailto:yugmakwana081207@gmail.com"
                className="w-14 h-14 rounded-full border border-white/5 bg-white/5 hover:border-emerald-500/40 text-gray-400 hover:text-emerald-400 flex items-center justify-center transition-all duration-300 hover:scale-110 relative group"
                title="Send Email"
              >
                <Mail size={20} />
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_15px_rgba(16,185,129,0.3)] pointer-events-none" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer copyright */}
      <footer className="mt-24 pt-8 border-t border-white/5 text-center flex flex-col sm:flex-row sm:justify-between items-center gap-4 text-[10px] sm:text-xs font-mono text-gray-600">
        <div className="flex items-center gap-2">
          <span>Designed with emerald ember theme</span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
        <span>&copy; {new Date().getFullYear()} Yug Makwana. All Rights Reserved.</span>
      </footer>
    </section>
  );
}
