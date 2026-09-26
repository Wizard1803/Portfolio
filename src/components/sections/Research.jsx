import React from 'react';
import SectionHeader from '../layout/SectionHeader';
import GlassCard from '../ui/GlassCard';
import TechTag from '../ui/TechTag';
import { researchNotes } from '../../data/portfolio-content';

/**
 * Research & Technical Notes Section
 * Covers low-level exploit analysis and cryptographic attack vectors.
 */
export default function Research() {
  return (
    <section className="relative">
      <SectionHeader number="05" title="RESEARCH & ANALYSIS" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {researchNotes.map((note) => (
          <GlassCard key={note.id} className="p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <TechTag className="text-[10px] text-zinc-400">{note.tag}</TechTag>
                <span className="font-mono text-xs text-zinc-500">{note.date}</span>
              </div>

              <h4 className="text-sm sm:text-[15px] font-medium text-zinc-100 leading-snug">
                {note.title}
              </h4>

              <p className="text-xs text-zinc-400 leading-relaxed">
                {note.summary}
              </p>
            </div>

            <div className="pt-2 border-t border-white/[0.05] flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                {note.category}
              </span>
              <span className="font-mono text-[10px] text-zinc-400 group-hover:text-white">
                READ_NOTE //
              </span>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
