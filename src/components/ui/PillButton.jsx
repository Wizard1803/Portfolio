import React from 'react';
import { motion } from 'framer-motion';

/**
 * Tactical Pill Button with Nested Icon Architecture
 * Supports 'primary' (solid white) and 'outline' (tactical dark glass).
 */
export default function PillButton({
  children,
  icon: Icon,
  variant = 'outline',
  href,
  onClick,
  download,
  className = '',
  target = '_self',
  rel = 'noopener noreferrer'
}) {
  const isPrimary = variant === 'primary';
  const baseClass = isPrimary ? 'primary-white-pill-btn' : 'tactical-pill-btn';
  const iconWrapper = isPrimary
    ? 'w-6 h-6 rounded-full bg-black/10 flex items-center justify-center ml-2 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
    : 'w-6 h-6 rounded-full bg-white/10 flex items-center justify-center ml-2.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5';

  const iconColor = isPrimary ? 'text-black' : 'text-white';

  const content = (
    <>
      <span className="leading-none">{children}</span>
      {Icon && (
        <span className={iconWrapper}>
          <Icon size={12} strokeWidth={2.2} className={iconColor} />
        </span>
      )}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.025 },
    whileTap: { scale: 0.975 },
    transition: { type: 'spring', stiffness: 120, damping: 20 }
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        download={download}
        className={`${baseClass} group cursor-pointer ${className}`}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={`${baseClass} group cursor-pointer ${className}`}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
