import React from 'react';
import SectionHeader from '../layout/SectionHeader';
import { personalInfo } from '../../data/portfolio-content';

/**
 * Professional Statement Section
 * Encodes the engineering philosophy, focus on resilience, and security methodology.
 */
export default function ProfessionalStatement() {
  return (
    <section className="relative">
      <SectionHeader number="01" title="STATEMENT" />

      <div className="space-y-4 text-zinc-300 text-sm sm:text-[15px] leading-relaxed">
        <p>
          I approach computing from the silicon upward. Security is not an afterthought or an external compliance checkbox—it is a direct byproduct of sound architectural fundamentals, memory guarantees, and strict interface boundaries.
        </p>
        <p className="text-zinc-400">
          My primary research centers on constructing lightweight telemetry agents, dissecting modern binary exploitation vectors, and implementing zero-trust cryptographic protocols that sustain high-throughput data pipelines without degrading latency.
        </p>
      </div>
    </section>
  );
}
