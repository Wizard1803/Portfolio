import React from 'react';
import { personalInfo } from '../../data/portfolio-content';

/**
 * Professional Statement Section
 * Focused centered sub-card inside the wide monolith closing the opening viewport cleanly before Education.
 */
export default function ProfessionalStatement() {
  return (
    <section className="relative max-w-[760px] mx-auto">
      <div className="glass-sub-card px-5 sm:px-9 py-[clamp(1.1rem,2.6dvh,1.65rem)] text-zinc-300 text-[clamp(0.875rem,1.85dvh,1.02rem)] leading-[1.6] text-center">
        <p>{personalInfo.bio}</p>
      </div>
    </section>
  );
}
