import React from 'react';
import SectionHeader from '../layout/SectionHeader';
import GlassCard from '../ui/GlassCard';
import TechTag from '../ui/TechTag';
import { education } from '../../data/portfolio-content';

/**
 * Education Section
 * Highlights degree, specialization, and foundational academic coursework.
 */
export default function Education() {
  return (
    <section className="relative">
      <SectionHeader number="02" title="EDUCATION" />

      <GlassCard className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <div>
            <h3 className="text-base sm:text-lg font-medium text-zinc-100">
              {education.degree}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-zinc-400 mt-0.5">
              {education.institution} • {education.specialization}
            </p>
          </div>
          <span className="font-mono text-xs text-zinc-500 whitespace-nowrap self-start sm:self-auto">
            {education.period}
          </span>
        </div>

        <ul className="space-y-2 text-xs sm:text-sm text-zinc-400 pt-2 border-t border-white/[0.06]">
          {education.highlights.map((highlight, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span className="font-mono text-zinc-600 text-xs mt-0.5">//</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 pt-2">
          <TechTag>Operating Systems</TechTag>
          <TechTag>Applied Cryptography</TechTag>
          <TechTag>Computer Architecture</TechTag>
          <TechTag>Networks</TechTag>
        </div>
      </GlassCard>
    </section>
  );
}
