import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Spotlight from './components/layout/Spotlight';
import GlassMonolith from './components/layout/GlassMonolith';
import Hero from './components/sections/Hero';
import ProfessionalStatement from './components/sections/ProfessionalStatement';
import Education from './components/sections/Education';
import Metrics from './components/sections/Metrics';
import FeaturedWork from './components/sections/FeaturedWork';
import Research from './components/sections/Research';
import Capabilities from './components/sections/Capabilities';
import Certifications from './components/sections/Certifications';
import Contact from './components/sections/Contact';

export default function App() {
  const [canvasTheme, setCanvasTheme] = useState('black');
  const shouldReduceMotion = useReducedMotion();

  // Sync canvas theme with document attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-canvas', canvasTheme);
  }, [canvasTheme]);

  const sectionMotion = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-40px' },
        transition: { type: 'spring', stiffness: 100, damping: 20 },
      };

  return (
    <div className="relative min-h-[100dvh] w-full selection:bg-white/20 selection:text-white overflow-x-hidden">
      {/* 1. Fixed Top-Apex Spotlight Overlay (Remains stationary on scroll) */}
      <Spotlight />

      {/* 2. Floating Central Glass Monolith Slab */}
      <main className="relative z-10 w-full flex justify-center">
        <GlassMonolith>
          <div className="space-y-12 sm:space-y-16">
            {/* Hero Section */}
            <Hero />

            {/* 01 // Statement */}
            <motion.div {...sectionMotion}>
              <ProfessionalStatement />
            </motion.div>

            {/* 02 // Education */}
            <motion.div {...sectionMotion}>
              <Education />
            </motion.div>

            {/* 03 // Telemetry Metrics */}
            <motion.div {...sectionMotion}>
              <Metrics />
            </motion.div>

            {/* 04 // Featured Systems (Asymmetric Grid) */}
            <motion.div {...sectionMotion}>
              <FeaturedWork />
            </motion.div>

            {/* 05 // Research & Analysis */}
            <motion.div {...sectionMotion}>
              <Research />
            </motion.div>

            {/* 06 // Capabilities */}
            <motion.div {...sectionMotion}>
              <Capabilities />
            </motion.div>

            {/* 07 // Credentials */}
            <motion.div {...sectionMotion}>
              <Certifications />
            </motion.div>

            {/* 08 // Contact & Canvas Toggle */}
            <motion.div {...sectionMotion}>
              <Contact
                currentTheme={canvasTheme}
                onToggleTheme={setCanvasTheme}
              />
            </motion.div>
          </div>
        </GlassMonolith>
      </main>
    </div>
  );
}
