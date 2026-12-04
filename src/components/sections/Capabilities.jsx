import React from 'react';
import { capabilities } from '../../data/portfolio-content';

/**
 * Capabilities Matrix Section
 * 4-column typographic layout directly on the monolith glass floor.
 */
export default function Capabilities() {
  return (
    <section aria-labelledby="capabilities-heading" className="relative max-w-[920px] mx-auto pt-1 pb-0.5">
      <h2 id="capabilities-heading" className="sr-only">Capabilities</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5 sm:gap-5">
        {capabilities.map((cat) => (
          <div key={cat.category} className="space-y-1.5">
            <h3 className="font-display font-medium text-zinc-100 tracking-[-0.01em] text-[13px] sm:text-sm">
              {cat.category}
            </h3>
            <ul className="space-y-1 text-zinc-400 text-[11px] sm:text-xs">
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
