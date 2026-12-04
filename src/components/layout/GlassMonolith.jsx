import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import PerchedSignature from './PerchedSignature';
import { SpotlightStateContext } from '../../hooks/useSpotlightState';

/**
 * Glass Monolith Container Component
 * Slab is unmounted during 'waiting' and 'name' stages so zero placeholder or border
 * can ever appear over the signature. At 'slab', it glides smoothly up before
 * the overhead spotlight & compositor-driven borders ignite at 'light'.
 */
export default function GlassMonolith({ children, stage = 'waiting', onFontReady }) {
  const [rimPercent, setRimPercent] = useState('84%');
  const bezelRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const slideStartPx = useMemo(
    () => (typeof window !== 'undefined' ? Math.min(Math.round(window.innerHeight * 0.58), 540) : 480),
    []
  );

  const showSlab = stage === 'slab' || stage === 'light';
  const showLight = stage === 'light';

  // Compute scrollable span once settled at 'light' & on resize (zero scroll listeners)
  useEffect(() => {
    if (!showLight || shouldReduceMotion || !bezelRef.current) return undefined;

    const syncTravelSpan = () => {
      const el = bezelRef.current;
      if (!el) return;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      el.style.setProperty('--bezel-travel', `${maxScroll}px`);
    };

    syncTravelSpan();

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(syncTravelSpan)
      : null;
    observer?.observe(document.documentElement);
    window.addEventListener('resize', syncTravelSpan, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', syncTravelSpan);
    };
  }, [showLight, shouldReduceMotion]);

  const slabInitial = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: slideStartPx };
  const slabAnimate = shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 };
  const slabTransition = shouldReduceMotion
    ? { duration: 0.25 }
    : {
        y: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 0.52, ease: 'easeOut' },
      };

  const lightMotion = {
    initial: { opacity: 0 },
    animate: { opacity: showLight ? 1 : 0 },
    transition: { duration: shouldReduceMotion ? 0.25 : 0.85, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <div className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-8 md:px-16 lg:px-28 pt-[4.75rem] sm:pt-[5.5rem] md:pt-[32dvh] pb-16 sm:pb-24 z-10">
      <div className="relative" style={{ '--sig-rim': rimPercent }}>
        {/* Act 1: Name alone at 32dvh */}
        <PerchedSignature
          layer="ink"
          stage={stage}
          onFontReady={onFontReady}
          onRimMeasure={setRimPercent}
        />
        <PerchedSignature layer="refraction" stage={stage} />

        {/* Act 2 & 3: Monolith renders ONLY once stage reaches 'slab' */}
        {showSlab && (
          <>
            <motion.div
              className="glass-outer-bezel relative z-10"
              style={{ willChange: showLight ? 'auto' : 'transform, opacity' }}
              initial={slabInitial}
              animate={slabAnimate}
              transition={slabTransition}
            >
              <div
                className={`glass-monolith-slab ${
                  showLight ? 'is-lit' : ''
                } px-5 pt-11 pb-7 sm:px-8 sm:pt-12 sm:pb-8 md:pt-[clamp(3.5rem,7dvh,5rem)] md:px-12 lg:px-14 md:pb-[clamp(1.75rem,4dvh,2.5rem)]`}
              >
                {showLight && (
                  <motion.div className="glass-light-surface" aria-hidden="true" {...lightMotion} />
                )}

                <div className="relative z-10">
                  <SpotlightStateContext.Provider value={showLight}>
                    {children}
                  </SpotlightStateContext.Provider>
                </div>
              </div>
            </motion.div>

            {/* Light-driven Double-Fresnel perimeter reflections & specular crest (mounted at Act 3) */}
            {showLight && (
              <div
                ref={bezelRef}
                className="absolute inset-0 pointer-events-none z-25"
                aria-hidden="true"
              >
                <motion.div className="glass-light-bezel" {...lightMotion}>
                  <div className="glass-light-bezel-beam" />
                </motion.div>
                <motion.div className="glass-liquid-inner-chamfer" {...lightMotion}>
                  <div className="glass-liquid-inner-beam" />
                </motion.div>
                <motion.div className="glass-light-crest" {...lightMotion} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
