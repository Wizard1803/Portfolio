import React from 'react';
import { capabilities } from '../../data/portfolio-content';

/**
 * Capabilities Matrix Section
 * 4-column typographic layout directly on the monolith glass floor.
 */
export default function Capabilities() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="relative max-w-[920px] mx-auto pt-7 sm:pt-8 border-t border-white/[0.07] space-y-4"
    >
      <h2
        id="capabilities-heading"
        className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400"
      >
        Capabilities
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-6 sm:gap-8">
        {capabilities.map((cat) => (
          <div key={cat.category} className="space-y-2">
            <h3 className="font-display font-medium text-zinc-100 tracking-[-0.01em] text-sm sm:text-[15px]">
              {cat.category}
            </h3>
            <ul className="space-y-1.5 text-zinc-400 text-xs sm:text-[13px]">
              {cat.skills.map((skill) => (
                <li key={skill} className="leading-snug">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
