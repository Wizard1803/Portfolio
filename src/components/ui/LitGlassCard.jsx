import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useSpotlightActive } from '../../hooks/useSpotlightState';
import { getAppleInteractiveProps } from './apple-motion';

/**
 * Reusable Top-Lit Smoked Glass Card
 * Borders graduate smoothly from bright upper light down the sides to transparent at bottom,
 * intensified purely on the browser compositor via CSS `animation-timeline: view()`.
 */
export default function LitGlassCard({
  as = 'div',
  variant = 'default',
  className = '',
  children,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();
  const isLightOn = useSpotlightActive();

  const isAnchor = as === 'a';
  const Tag = isAnchor ? motion.a : as;
  const baseClass = variant === 'lit' ? 'glass-sub-card-lit' : 'glass-sub-card';
  const interactiveMotion = isAnchor
    ? getAppleInteractiveProps(shouldReduceMotion, { hoverScale: 1, hoverY: -2, tapScale: 0.988 })
    : {};

  return (
    <Tag className={`${baseClass} ${className}`} {...interactiveMotion} {...props}>
      {isAnchor && <div className="glass-card-hover-glaze" aria-hidden="true" />}
      {children}

      {isLightOn && (
        <motion.div
          className="glass-card-light-overlay absolute inset-0 rounded-[inherit] pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.25 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="glass-card-scroll-beam absolute inset-0 rounded-[inherit] pointer-events-none">
            <div className="glass-card-top-rim" />
            <div className="glass-card-top-glaze" />
          </div>
        </motion.div>
      )}
    </Tag>
  );
}
