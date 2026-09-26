import React from 'react';

/**
 * Reusable Glass Sub-Card
 * Double-bezel interior container for education, projects, and research notes.
 */
export default function GlassCard({ children, className = '', hoverEffect = true, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`glass-sub-card p-5 sm:p-6 ${hoverEffect ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
