import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Scroll Threshold Cue (Reversible)
 * Pinned to the bottom of the opening fold; disappears smoothly once scrolling starts.
 */
export default function ScrollThresholdCue({ active = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="flex justify-center pointer-events-none select-none"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: active ? 1 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0.25 : 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="scroll-cue-fade">
          <div className="scroll-cue-thread">
            <div className="scroll-cue-bead" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
