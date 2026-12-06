import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Terminal, Code2, Cloud, Shield, FileText, ArrowUpRight } from 'lucide-react';
import LitGlassCard from '../ui/LitGlassCard';
import TechTag from '../ui/TechTag';
import { getAppleArrowProps } from '../ui/apple-motion';
import { featuredProjects, hashnodeWriteups } from '../../data/portfolio-content';

const WORK_GRID_CLASS = 'grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-[clamp(0.75rem,1.9dvh,1.1rem)]';

const iconMap = {
  terminal: Terminal,
  code: Code2,
  cloud: Cloud,
  shield: Shield,
};

/**
 * Featured Systems & Research
 * Balanced smoked glass project & write-up grids.
 */
export default function FeaturedWork() {
  const shouldReduceMotion = useReducedMotion();
  const arrowMotion = getAppleArrowProps(shouldReduceMotion);

  return (
    <section aria-labelledby="work-heading" className="relative max-w-[920px] mx-auto space-y-3 md:space-y-[clamp(0.75rem,1.9dvh,1.1rem)]">
      <h2 id="work-heading" className="sr-only">Featured Projects &amp; Write-ups</h2>
      {/* Balanced Machined Glass Project Grid */}
      <div className={WORK_GRID_CLASS}>
        {featuredProjects.map((project) => {
          const Icon = iconMap[project.iconType] || Terminal;
          const hasLink = Boolean(project.url);
          const linkProps = hasLink
            ? {
              as: 'a',
              href: project.url,
              target: '_blank',
              rel: 'noopener noreferrer',
              'aria-label': `View ${project.title} repository`,
            }
            : { as: 'div' };

          return (
            <LitGlassCard
              key={project.id}
              {...linkProps}
              className={`group flex flex-col justify-between p-4 sm:p-[clamp(0.95rem,2.1dvh,1.25rem)] gap-2.5 ${hasLink ? 'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/35' : ''
                }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Icon size={15} strokeWidth={1.6} className="text-zinc-200 shrink-0" />
                    <h3 className="font-display text-[clamp(0.92rem,1.85dvh,1.05rem)] font-medium text-white tracking-[-0.015em] truncate">
                      {project.title}
                    </h3>
                  </div>

                  {hasLink ? (
                    <motion.span className="inline-flex shrink-0" {...arrowMotion}>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.6}
                        className="text-zinc-400 group-hover:text-white transition-colors duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      />
                    </motion.span>
                  ) : project.status ? (
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-zinc-400 shrink-0">
                      {project.status}
                    </span>
                  ) : null}
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {project.subtitle}
                </p>
              </div>

              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {project.tags.map((tag) => (
                    <TechTag key={tag} className="text-[10px] px-2 py-0.5">
                      {tag}
                    </TechTag>
                  ))}
                </div>
              )}
            </LitGlassCard>
          );
        })}
      </div>

      {/* Dedicated Hashnode Write-up Grid */}
      {hashnodeWriteups.length > 0 && (
        <div className={WORK_GRID_CLASS}>
          {hashnodeWriteups.map((writeup) => (
            <LitGlassCard
              key={writeup.id}
              as="a"
              href={writeup.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read ${writeup.title}`}
              className="group flex flex-col justify-between p-4 sm:p-[clamp(0.95rem,2.1dvh,1.25rem)] gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/35"
            >
              <div className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-[clamp(0.92rem,1.85dvh,1.05rem)] font-medium text-white tracking-[-0.015em] flex items-start gap-2 min-w-0">
                    <FileText size={15} strokeWidth={1.6} className="text-zinc-200 shrink-0 mt-0.5" />
                    <span>{writeup.title}</span>
                  </h3>
                  <motion.span className="inline-flex shrink-0 mt-0.5" {...arrowMotion}>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.6}
                      className="text-zinc-400 group-hover:text-white transition-colors duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    />
                  </motion.span>
                </div>
                <p className="font-sans text-xs text-zinc-400">
                  {writeup.subtitle}
                </p>
              </div>

              {writeup.abstract && (
                <p className="text-xs text-zinc-400/90 leading-relaxed pt-0.5 line-clamp-2">
                  <span className="text-zinc-400">Abstract: </span>
                  {writeup.abstract}
                </p>
              )}
            </LitGlassCard>
          ))}
        </div>
      )}
    </section>
  );
}
