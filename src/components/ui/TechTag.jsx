import React from 'react';

/**
 * Monospace Bracketed Pill Tech Tag
 * Displays technologies with monospace brackets: [ Tag ]
 */
export default function TechTag({ children, className = '' }) {
  return (
    <span className={`tech-pill-badge select-none ${className}`}>
      <span className="text-zinc-400/80 text-[10px] font-mono leading-none">[</span>
      <span className="px-0.5">{children}</span>
      <span className="text-zinc-400/80 text-[10px] font-mono leading-none">]</span>
    </span>
  );
}
