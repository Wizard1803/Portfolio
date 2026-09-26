import React from 'react';

/**
 * Glass Monolith Container Component
 * The central physical glass slab housing all portfolio sections.
 * Features a machined double-bezel edge, specular highlights, and ambient shadow.
 */
export default function GlassMonolith({ children }) {
  return (
    <div className="relative w-full max-w-[680px] md:max-w-[720px] mx-auto px-3 sm:px-4 pt-16 pb-24 z-10">
      {/* Outer machined bezel highlight ring */}
      <div className="glass-outer-bezel">
        {/* Main monolith slab surface */}
        <div className="glass-monolith-slab px-6 py-10 sm:px-10 sm:py-14">
          {children}
        </div>
      </div>
    </div>
  );
}
