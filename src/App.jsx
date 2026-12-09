import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { frame, cancelFrame } from 'framer-motion/dom';
import Lenis from 'lenis';
import Spotlight from './components/layout/Spotlight';
import GlassMonolith from './components/layout/GlassMonolith';
import ScrollThresholdCue from './components/layout/ScrollThresholdCue';
import Hero from './components/sections/Hero';
import ProfessionalStatement from './components/sections/ProfessionalStatement';
import Education from './components/sections/Education';
import FeaturedWork from './components/sections/FeaturedWork';
import HandsOnPractice from './components/sections/HandsOnPractice';
import Capabilities from './components/sections/Capabilities';
import Contact from './components/sections/Contact';
import CustomCursor from './components/ui/CustomCursor';
import { APPLE_REVEAL_SPRING } from './components/ui/apple-motion';

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const [isFontReady, setIsFontReady] = useState(
    () => (typeof document !== 'undefined' && document.fonts?.check?.('400 16px Purgatory')) || false
  );
  const [revealStep, setRevealStep] = useState('name');
  const [canScroll, setCanScroll] = useState(true);
  const scrollListenersRef = useRef(null);
  if (scrollListenersRef.current === null) {
    scrollListenersRef.current = new Set();
  }

  const subscribeScroll = useCallback((listener) => {
    const listeners = scrollListenersRef.current;
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, []);

  const stage = !isFontReady ? 'waiting' : shouldReduceMotion ? 'light' : revealStep;

  // Async curtain timers after Purgatory font readiness:
  // 'name' (0ms) -> 'slab' (+950ms) -> 'light' (+1950ms)
  useEffect(() => {
    if (!isFontReady || shouldReduceMotion) return undefined;

    const slabTimer = setTimeout(() => setRevealStep('slab'), 950);
    const lightTimer = setTimeout(() => setRevealStep('light'), 1950);

    return () => {
      clearTimeout(slabTimer);
      clearTimeout(lightTimer);
    };
  }, [isFontReady, shouldReduceMotion]);

  useEffect(() => {
    if (stage !== 'slab' && stage !== 'light') return undefined;

    const syncCanScroll = () => {
      setCanScroll(document.documentElement.scrollHeight > window.innerHeight + 24);
    };

    syncCanScroll();

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(syncCanScroll)
      : null;
    observer?.observe(document.documentElement);
    window.addEventListener('resize', syncCanScroll, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', syncCanScroll);
    };
  }, [stage]);

  const isLenisActive = stage === 'light' && !shouldReduceMotion;

  // Exponential ease-out wheel smoothing synced with Framer Motion's frame loop (touch stays native)
  useEffect(() => {
    if (!isLenisActive || typeof window === 'undefined') {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
      autoRaf: false,
    });

    const unsubscribeScroll = lenis.on('scroll', (instance) => {
      for (const listener of scrollListenersRef.current) {
        listener(instance.scroll);
      }
    });

    const syncLenisFrame = ({ timestamp }) => lenis.raf(timestamp);
    frame.update(syncLenisFrame, true);

    const handleLayoutSettled = () => lenis.resize();
    window.addEventListener('portfolio:layout-settled', handleLayoutSettled);

    return () => {
      unsubscribeScroll();
      cancelFrame(syncLenisFrame);
      window.removeEventListener('portfolio:layout-settled', handleLayoutSettled);
      lenis.destroy();
    };
  }, [isLenisActive]);

  const scrollSectionMotion = shouldReduceMotion
    ? {}
    : {
      initial: { opacity: 0, y: 10 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.05 },
      transition: APPLE_REVEAL_SPRING,
    };

  return (
    <div className="relative min-h-[100dvh] w-full selection:bg-white/20 selection:text-white overflow-x-clip">
      <CustomCursor subscribeScroll={subscribeScroll} isLenisActive={isLenisActive} />
      {/* Act 3: Overhead stage spotlight switches on after name & slab settle */}
      <Spotlight active={stage === 'light'} />

      {/* Acts 1–3: Name alone -> Slab + content slide in from bottom -> Light + Glass ignite */}
      <main className="relative z-10 w-full flex flex-col items-center">
        <GlassMonolith stage={stage} onFontReady={setIsFontReady}>
          <div className="space-y-4 md:space-y-[clamp(0.95rem,2.1dvh,1.35rem)]">
            <div className="space-y-[clamp(1.35rem,3.4dvh,2.15rem)]">
              <Hero />
              <ProfessionalStatement />
            </div>

            <ScrollThresholdCue active={stage === 'light' && canScroll} />

            <div
              data-scroll-emerge={canScroll ? 'true' : 'false'}
              className="scroll-body-emerge space-y-8 md:space-y-[clamp(2rem,4.4dvh,2.75rem)]"
            >
              <FeaturedWork />

              <motion.div {...scrollSectionMotion}>
                <HandsOnPractice />
              </motion.div>

              <motion.div {...scrollSectionMotion}>
                <Capabilities />
              </motion.div>

              <motion.div {...scrollSectionMotion}>
                <Education />
              </motion.div>

              <motion.div {...scrollSectionMotion}>
                <Contact />
              </motion.div>
            </div>
          </div>
        </GlassMonolith>
      </main>
    </div>
  );
}
