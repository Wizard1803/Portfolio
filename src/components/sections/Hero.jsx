import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import PillButton from '../ui/PillButton';
import { personalInfo } from '../../data/portfolio-content';

/**
 * Hero Section
 * Features the flowing perched signature name across the monolith border,
 * editorial typography with serif emphasis, and primary high-contrast CTA.
 */
export default function Hero() {
  return (
    <section className="relative pt-6 sm:pt-8 pb-10 sm:pb-12">
      {/* Perched Signature Name — baseline crosses the glass monolith top edge */}
      <div className="absolute -top-16 sm:-top-20 md:-top-24 left-0 right-0 flex justify-center pointer-events-none z-20">
        <h1 className="perched-script-name text-5xl sm:text-6xl md:text-[5rem] text-center px-4 leading-none">
          {personalInfo.perchedName}
        </h1>
      </div>

      <div className="space-y-6">
        {/* Status Eyebrow Badge */}
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-[11px] sm:text-xs text-zinc-400 tracking-wider uppercase select-none">
            Parul University // CSE (2023 — 2027)
          </span>
        </div>

        {/* Editorial Headline with Italic Emphasis */}
        <h2 className="text-2xl sm:text-3xl md:text-[2rem] leading-[1.25] tracking-tight font-medium text-zinc-100 max-w-[580px]">
          Engineering resilient systems and defensive architectures that refuse to{' '}
          <span className="font-serif italic font-normal text-white px-1">break</span>.
        </h2>

        {/* Concise Statement */}
        <p className="text-zinc-400 text-sm sm:text-[15px] leading-relaxed max-w-[540px]">
          {personalInfo.tagline} Focused on memory-safe primitives, kernel-level telemetry, and binary exploitation defense.
        </p>

        {/* Tactical CTAs: Primary High-Contrast White Pill + Sleek Outline */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <PillButton
            href={personalInfo.resumeUrl}
            download="Piyush_Kumawat_Resume.pdf"
            variant="primary"
            icon={Download}
          >
            Download Resume
          </PillButton>

          <PillButton
            href="#contact"
            variant="outline"
            icon={ArrowUpRight}
            className="border-zinc-800 text-zinc-300 hover:text-white"
          >
            Initiate Contact
          </PillButton>
        </div>
      </div>
    </section>
  );
}
