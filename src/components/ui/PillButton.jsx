import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { getAppleArrowProps, getAppleInteractiveProps } from './apple-motion';

/**
 * Tactical Pill Link with Nested Icon Architecture
 * Supports 'primary' (solid white) and 'outline' (tactical dark glass).
 */
export default function PillButton({
  children,
  icon: Icon,
  variant = 'outline',
  href,
  download,
  className = '',
  target = '_self',
  rel = 'noopener noreferrer',
}) {
  const shouldReduceMotion = useReducedMotion();
  const isPrimary = variant === 'primary';
  const baseClass = isPrimary ? 'primary-white-pill-btn' : 'tactical-pill-btn';
  const iconWrapper = isPrimary
    ? 'w-6 h-6 rounded-full bg-black/10 flex items-center justify-center ml-2'
    : 'w-6 h-6 rounded-full bg-white/10 flex items-center justify-center ml-2.5';

  const iconColor = isPrimary ? 'text-black' : 'text-white';
  const motionProps = getAppleInteractiveProps(shouldReduceMotion);
  const arrowProps = getAppleArrowProps(shouldReduceMotion);

  return (
    <motion.a
      href={href}
      target={target}
      rel={target === '_blank' ? rel : undefined}
      download={download}
      className={`${baseClass} group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 ${className}`}
      {...motionProps}
    >
      <span className="leading-none">{children}</span>
      {Icon && (
        <motion.span className={iconWrapper} {...arrowProps}>
          <Icon size={12} strokeWidth={2.2} className={iconColor} />
        </motion.span>
      )}
    </motion.a>
  );
}
