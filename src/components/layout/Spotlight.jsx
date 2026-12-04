import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Fixed Top-Apex Spotlight Component
 * Remains completely off until stage === 'light', then turns on downward from ceiling apex.
 */
export default function Spotlight({ active = false }) {
  const shouldReduceMotion = useReducedMotion();

  if (!active) return null;

  return (
    <motion.div
      className="spotlight-container"
      style={{ transformOrigin: '50% 0%' }}
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scaleY: 0.88, scaleX: 0.94 }}
      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scaleY: 1, scaleX: 1 }}
      transition={{ duration: shouldReduceMotion ? 0.25 : 0.9, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      {/* 1. Overhead obsidian sky wash tapering down to pure black */}
      <div className="spotlight-apex-beam" />

      {/* 2. Continuous expanding conical beam */}
      <div className="spotlight-conical-beam" />

      {/* 3. Subtle volumetric optical light shafts */}
      <div className="spotlight-rays" />

      {/* 4. Tight ceiling entrance fixture hotspot */}
      <div className="spotlight-source-pin" />

      {/* 5. Fixed optical film-grain dither preventing gradient banding */}
      <div className="spotlight-grain" />
    </motion.div>
  );
}
