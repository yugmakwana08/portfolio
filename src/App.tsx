import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import BackgroundFX from './components/BackgroundFX';

export default function App() {
  return (
    <div className="relative min-h-screen text-gray-100 bg-[#040706] antialiased selection:bg-emerald-500/20 selection:text-emerald-300">
      {/* 1. Interactive Cinema Background Effects */}
      <BackgroundFX />

      {/* 2. Soft Emerald/Amber Lagged custom cursor trail */}
      <CustomCursor />

      {/* 3. Floating Glassmorphic Pill Navbar */}
      <Navbar />

      {/* 4. Single Page Scroll-driven Sections */}
      <main className="relative z-10 w-full">
        {/* Hero Section */}
        <Hero />

        {/* About Me Section */}
        <About />

        {/* Skills & Tech stack categorized chips */}
        <Skills />

        {/* Experience Section */}
        <Experience />

        {/* Projects Section with Live Interactive Demo playgrounds */}
        <Projects />

        {/* Achievements Timeline */}
        <Achievements />

        {/* Working-styled contact form with circular socials */}
        <Contact />
      </main>
    </div>
  );
}
