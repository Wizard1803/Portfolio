import React from 'react';
import SectionHeader from '../layout/SectionHeader';
import TechTag from '../ui/TechTag';
import { capabilities } from '../../data/portfolio-content';

/**
 * Capabilities Matrix Section
 * 4-category engineering competency grid.
 */
export default function Capabilities() {
  return (
    <section className="relative">
      <SectionHeader number="06" title="CAPABILITIES" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {capabilities.map((cat, idx) => (
          <div
            key={idx}
            className="glass-sub-card p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <span className="font-mono text-xs font-medium text-zinc-200 uppercase tracking-wider">
                {cat.category}
              </span>
              <span className="font-mono text-[10px] text-zinc-500">
                0{idx + 1}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {cat.skills.map((skill) => (
                <TechTag key={skill} className="text-[11px]">
                  {skill}
                </TechTag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
