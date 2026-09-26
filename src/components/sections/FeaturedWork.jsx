import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import SectionHeader from '../layout/SectionHeader';
import GlassCard from '../ui/GlassCard';
import TechTag from '../ui/TechTag';
import TiltCard from '../ui/TiltCard';
import { featuredProjects } from '../../data/portfolio-content';

/**
 * Featured Work Section
 * Asymmetric Bento layout with flagship project (Hashtrace) and secondary systems.
 * Matches preview_card_fading_header.jpg spec with bracketed tags and GitHub action.
 */
export default function FeaturedWork() {
  const flagship = featuredProjects.find((p) => p.isFlagship);
  const secondaryProjects = featuredProjects.filter((p) => !p.isFlagship);

  return (
    <section className="relative">
      <SectionHeader number="04" title="FEATURED SYSTEMS" />

      <div className="space-y-5">
        {/* Flagship System — Full Width with 3D Tilt */}
        {flagship && (
          <TiltCard maxTilt={2}>
            <GlassCard className="p-6 sm:p-8 space-y-5 border-white/[0.09] bg-white/[0.025]">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] tracking-wider uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                      {flagship.badge}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">// {flagship.category}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight pt-1">
                    {flagship.title}
                  </h3>
                  <p className="font-mono text-xs text-zinc-400">
                    {flagship.subtitle}
                  </p>
                </div>
              </div>

              {/* Bracketed Pills directly under title */}
              <div className="flex flex-wrap gap-2 pt-1">
                {flagship.tags.map((tag) => (
                  <TechTag key={tag}>{tag}</TechTag>
                ))}
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed">
                {flagship.description}
              </p>

              <div className="p-3 rounded-lg bg-black/40 border border-white/[0.05] font-mono text-xs text-zinc-400 flex items-center justify-between flex-wrap gap-2">
                <span className="text-zinc-500">Telemetry Benchmark:</span>
                <span className="text-zinc-200 font-medium">{flagship.metrics}</span>
              </div>

              {/* Dedicated View on GitHub button matching preview */}
              <div className="flex justify-end pt-2">
                <a
                  href={flagship.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactical-pill-btn flex items-center gap-2 text-xs font-mono text-zinc-200 hover:text-white"
                  aria-label={`View ${flagship.title} on GitHub`}
                >
                  <GithubIcon size={14} />
                  <span>View on GitHub</span>
                  <ArrowUpRight size={13} className="text-zinc-400" />
                </a>
              </div>
            </GlassCard>
          </TiltCard>
        )}

        {/* Secondary Systems — 2 Columns (Asymmetric Mobile Collapse) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {secondaryProjects.map((project) => (
            <TiltCard key={project.id} maxTilt={2.5}>
              <GlassCard className="h-full flex flex-col justify-between p-5 sm:p-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-wider uppercase text-zinc-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
                      {project.badge}
                    </span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-white transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-white tracking-tight">
                      {project.title}
                    </h4>
                    <p className="font-mono text-[11px] text-zinc-400 mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-white/[0.05]">
                  <div className="font-mono text-[11px] text-zinc-400 flex justify-between">
                    <span className="text-zinc-500">Benchmark:</span>
                    <span className="text-zinc-300">{project.metrics}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <TechTag key={tag}>{tag}</TechTag>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
