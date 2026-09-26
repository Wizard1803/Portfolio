import React from 'react';

/**
 * Fading Section Header Component
 * Renders [ 01 // SECTION TITLE ] with a horizontal rule fading into transparency
 */
export default function SectionHeader({ number, title, className = '' }) {
  return (
    <div className={`flex items-center gap-3 w-full my-8 ${className}`}>
      <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono tracking-[0.14em] text-zinc-400 uppercase select-none">
        <span className="text-zinc-600">[</span>
        <span className="text-zinc-400 font-medium">{number}</span>
        <span className="text-zinc-600">//</span>
        <span className="text-zinc-200 font-medium tracking-[0.16em]">{title}</span>
        <span className="text-zinc-600">]</span>
      </div>
      <div className="fading-section-rule" aria-hidden="true" />
    </div>
  );
}
