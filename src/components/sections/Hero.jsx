import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import PillButton from '../ui/PillButton';
import { getAppleInteractiveProps } from '../ui/apple-motion';
import { getProfileLinks } from '../ui/profile-links';
import { personalInfo } from '../../data/portfolio-content';

const PROFILE_LINK_CLASS =
  'inline-flex items-center gap-2 min-h-[44px] md:min-h-[34px] px-3 text-[clamp(0.82rem,1.55dvh,0.92rem)] font-sans tracking-[0.01em] text-zinc-400 hover:text-white transition-colors duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 rounded-full';

const QUICK_PROFILES = getProfileLinks('hero');

/**
 * Hero Section
 * Travels upward inside the rising GlassMonolith slab in Act 2 without premature per-element pop.
 */
export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const linkMotion = getAppleInteractiveProps(shouldReduceMotion, {
    hoverScale: 1.025,
    tapScale: 0.96,
  });

  return (
    <header className="relative">
      <div className="text-center max-w-[700px] mx-auto">
        <h2 className="font-display text-[clamp(1.5rem,3.8dvh,2.5rem)] leading-[1.15] tracking-[-0.025em] font-light text-zinc-100">
          {personalInfo.headlinePrefix}{' '}
          <span className="font-serif italic font-normal text-white">
            {personalInfo.headlineAccent}
          </span>
        </h2>

        <p className="mt-[clamp(0.7rem,1.8dvh,1.1rem)] font-sans text-[clamp(0.82rem,1.65dvh,0.95rem)] text-zinc-400 tracking-[0.02em] select-none">
          {personalInfo.subtitle}
        </p>

        <div className="pt-[clamp(1rem,2.6dvh,1.65rem)] flex flex-col items-center gap-[clamp(0.65rem,1.6dvh,1rem)]">
          <PillButton
            href={personalInfo.resumeUrl}
            download={personalInfo.resumeDownloadName}
            variant="primary"
          >
            {personalInfo.resumeLabel}
          </PillButton>

          <nav
            aria-label="Quick profile links"
            className="flex items-center justify-center flex-wrap gap-x-1.5 gap-y-1"
          >
            {QUICK_PROFILES.map(({ label, ariaLabel, href, icon: Icon, external }, idx) => (
              <React.Fragment key={label}>
                {idx > 0 && <span aria-hidden="true" className="h-3 w-px bg-white/12" />}
                <motion.a
                  href={href}
                  aria-label={ariaLabel}
                  className={PROFILE_LINK_CLASS}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...linkMotion}
                >
                  <Icon size={15} strokeWidth={1.5} className="shrink-0" />
                  <span>{label}</span>
                </motion.a>
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
