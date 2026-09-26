import React from 'react';
import { ShieldCheck } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import GlassCard from '../ui/GlassCard';
import { certifications } from '../../data/portfolio-content';

/**
 * Certifications & Credentials Section
 * Professional validation in penetration testing and system security.
 */
export default function Certifications() {
  return (
    <section className="relative">
      <SectionHeader number="07" title="CREDENTIALS" />

      <div className="space-y-3">
        {certifications.map((cert, index) => (
          <GlassCard key={index} className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <ShieldCheck size={16} className="text-zinc-200" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-zinc-100">
                  {cert.name}
                </h4>
                <p className="font-mono text-[11px] text-zinc-400 mt-0.5">
                  {cert.issuer}
                </p>
              </div>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 bg-white/5 border border-white/10 px-2 py-1 rounded-full whitespace-nowrap">
              {cert.status}
            </span>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
