import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import LitGlassCard from '../ui/LitGlassCard';
import { getAppleArrowProps } from '../ui/apple-motion';
import { education, certifications } from '../../data/portfolio-content';

function CertificationContent({ title, issuer, year, isLink, arrowMotion }) {
  return (
    <>
      <span className={isLink ? 'text-zinc-200 group-hover:text-white transition-colors duration-200' : 'text-zinc-200'}>
        {title}
      </span>
      <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-zinc-400 shrink-0">
        <span>{issuer} · {year}</span>
        {isLink && (
          <motion.span className="inline-flex shrink-0" {...arrowMotion}>
            <ArrowUpRight
              size={12}
              strokeWidth={1.6}
              className="text-zinc-400 group-hover:text-white transition-colors duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
            />
          </motion.span>
        )}
      </span>
    </>
  );
}

/**
 * Education & Certifications Section
 * Top-lit glass plaque pairing undergraduate degree, coursework, and verified credentials.
 */
export default function Education() {
  const shouldReduceMotion = useReducedMotion();
  const arrowMotion = getAppleArrowProps(shouldReduceMotion);

  return (
    <section aria-labelledby="education-heading" className="relative max-w-[920px] mx-auto">
      <h2 id="education-heading" className="sr-only">Education &amp; Certifications</h2>
      <LitGlassCard
        variant="lit"
        className="p-5 sm:p-7"
      >
        <div className="space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
            <h3 className="font-display text-[clamp(0.98rem,1.95dvh,1.15rem)] font-medium text-zinc-100 tracking-[-0.015em]">
              {education.degree}
            </h3>
            <span className="font-mono text-[11.5px] text-zinc-400 shrink-0">
              {education.institution} · {education.period}
            </span>
          </div>

          {education.coursework?.length > 0 && (
            <p className="text-[13px] text-zinc-400 leading-[1.6]">
              <span className="text-zinc-300">Coursework: </span>
              {education.coursework.join(' · ')}
            </p>
          )}
        </div>

        {certifications?.length > 0 && (
          <div className="border-t border-white/[0.07] pt-4 mt-4 space-y-2.5">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              Certifications
            </h4>
            <ul className="space-y-1">
              {certifications.map(({ title, issuer, year, url }) => (
                <li key={title}>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${title} certificate (PDF)`}
                      className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4 rounded-xl -mx-2.5 px-2.5 py-1.5 min-h-[44px] sm:min-h-0 text-[13px] transition-colors duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/35"
                    >
                      <CertificationContent
                        title={title}
                        issuer={issuer}
                        year={year}
                        isLink
                        arrowMotion={arrowMotion}
                      />
                    </a>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4 py-1.5 text-[13px]">
                      <CertificationContent
                        title={title}
                        issuer={issuer}
                        year={year}
                        isLink={false}
                        arrowMotion={arrowMotion}
                      />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </LitGlassCard>
    </section>
  );
}
