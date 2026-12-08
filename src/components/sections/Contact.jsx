import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';
import PillButton from '../ui/PillButton';
import { getAppleArrowProps, getAppleInteractiveProps } from '../ui/apple-motion';
import { getProfileLinks } from '../ui/profile-links';
import { contactContent, contactLinks, personalInfo } from '../../data/portfolio-content';

const CONTACT_PROFILES = getProfileLinks('contact');
const CURRENT_YEAR = new Date().getFullYear();

/**
 * Contact & Verification Section
 * Compact closing footer integrated seamlessly at the monolith base.
 */
export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const pillMotion = getAppleInteractiveProps(shouldReduceMotion);
  const arrowMotion = getAppleArrowProps(shouldReduceMotion);

  return (
    <footer id="contact" className="relative max-w-[920px] mx-auto pt-7 sm:pt-8 border-t border-white/[0.08] space-y-4">
      <div className="space-y-3.5">
        <p className="text-zinc-400 text-[13px] leading-[1.6] max-w-[560px]">
          {contactContent.pitch}
        </p>

        <nav aria-label="Contact and profile links" className="flex flex-wrap items-center gap-2.5">
          <PillButton href={contactLinks.email} icon={Mail}>
            {contactContent.ctaLabel}
          </PillButton>

          {CONTACT_PROFILES.map(({ label, ariaLabel, href, icon: Icon }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group tactical-pill-btn gap-1.5 text-zinc-300 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
              aria-label={ariaLabel}
              {...pillMotion}
            >
              <Icon size={14} strokeWidth={1.5} className="shrink-0" />
              <span>{label}</span>
              <motion.span className="inline-flex shrink-0" {...arrowMotion}>
                <ArrowUpRight
                  size={12}
                  className="text-zinc-400 group-hover:text-white transition-colors duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
                />
              </motion.span>
            </motion.a>
          ))}
        </nav>
      </div>

      <div className="text-[11.5px] font-mono text-zinc-400 pt-4 border-t border-white/[0.05]">
        <span>© {CURRENT_YEAR} {personalInfo.name}</span>
      </div>
    </footer>
  );
}
