import React from 'react';
import LitGlassCard from '../ui/LitGlassCard';
import { education } from '../../data/portfolio-content';

/**
 * Education Section
 * Focused top-lit glass plaque balanced inside the wide monolith.
 */
export default function Education() {
  return (
    <section aria-labelledby="education-heading" className="relative max-w-[600px] mx-auto">
      <h2 id="education-heading" className="sr-only">Education</h2>
      <LitGlassCard
        variant="lit"
        className="px-5 sm:px-6 py-[clamp(0.85rem,2dvh,1.25rem)] flex flex-col gap-1 text-center"
      >
        <h3 className="font-display text-[clamp(0.95rem,1.9dvh,1.1rem)] font-medium text-zinc-100 tracking-[-0.015em]">
          {education.degree}
        </h3>
        <p className="font-sans text-[clamp(0.75rem,1.45dvh,0.85rem)] text-zinc-400">
          {education.institution} ({education.period})
        </p>
      </LitGlassCard>
    </section>
  );
}
