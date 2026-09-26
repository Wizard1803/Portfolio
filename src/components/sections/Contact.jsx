import { Mail, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import SectionHeader from '../layout/SectionHeader';
import PillButton from '../ui/PillButton';
import { contactLinks, personalInfo } from '../../data/portfolio-content';

/**
 * Contact & Verification Section
 * Minimalist handles, direct secure email touchpoint, and footer verification.
 */
export default function Contact({ currentTheme, onToggleTheme }) {
  return (
    <section id="contact" className="relative pt-2">
      <SectionHeader number="08" title="CONTACT & TELEMETRY" />

      <div className="space-y-6">
        <p className="text-zinc-400 text-sm leading-relaxed max-w-[500px]">
          Always interested in collaborating on low-level security research, binary analysis frameworks, or high-throughput systems.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <PillButton
            href={contactLinks.email}
            icon={Mail}
          >
            Send Secure Email
          </PillButton>

          <a
            href={contactLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="tactical-pill-btn flex items-center gap-2 text-zinc-300 hover:text-white"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={15} />
            <span>GitHub</span>
            <ArrowUpRight size={13} className="text-zinc-500" />
          </a>

          <a
            href={contactLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="tactical-pill-btn flex items-center gap-2 text-zinc-300 hover:text-white"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={15} />
            <span>LinkedIn</span>
            <ArrowUpRight size={13} className="text-zinc-500" />
          </a>
        </div>

        {/* Minimalist Engineered Footer */}
        <div className="pt-10 mt-10 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} {personalInfo.name}</span>
            <span>//</span>
            <span className="text-zinc-600">ALL SYSTEMS NOMINAL</span>
          </div>

          {/* Canvas Variant Live Toggle Switch */}
          <div className="flex items-center gap-2 bg-black/60 border border-white/10 rounded-full px-2 py-1 text-[11px]">
            <span className="text-zinc-500 pl-1">CANVAS:</span>
            <button
              type="button"
              onClick={() => onToggleTheme('black')}
              className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                currentTheme === 'black'
                  ? 'bg-white/15 text-white font-medium border border-white/20'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Pure Black
            </button>
            <button
              type="button"
              onClick={() => onToggleTheme('obsidian')}
              className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                currentTheme === 'obsidian'
                  ? 'bg-white/15 text-white font-medium border border-white/20'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Deep Obsidian
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
