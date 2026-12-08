import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { getAppleArrowProps } from '../ui/apple-motion';
import { handsOnPractice } from '../../data/portfolio-content';

function PracticeEntryContent({ item, arrowMotion }) {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <h3 className="font-display text-sm sm:text-[15px] font-medium text-zinc-100 group-hover:text-white tracking-[-0.01em] truncate">
            {item.title}
          </h3>
          {item.badge && (
            <span className="font-mono text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 rounded-full bg-white/[0.045] border border-white/[0.11] text-zinc-300 shrink-0">
              {item.badge}
            </span>
          )}
        </div>

        {item.url && (
          <motion.span className="inline-flex shrink-0" {...arrowMotion}>
            <ArrowUpRight
              size={14}
              strokeWidth={1.6}
              className="text-zinc-400 group-hover:text-white transition-colors duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
            />
          </motion.span>
        )}
      </div>

      <p className="text-[13px] text-zinc-400 leading-[1.6] mt-1.5">
        {item.description}
      </p>
    </>
  );
}

/**
 * Hands-On Practice Section
 * Slim 2x2 borderless monolith floor grid for labs, simulations, and security platforms.
 */
export default function HandsOnPractice() {
  const shouldReduceMotion = useReducedMotion();
  const arrowMotion = getAppleArrowProps(shouldReduceMotion);

  return (
    <section
      aria-labelledby="practice-heading"
      className="relative max-w-[920px] mx-auto pt-7 sm:pt-8 border-t border-white/[0.07] space-y-4"
    >
      <h2
        id="practice-heading"
        className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400"
      >
        Hands-On Practice
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
        {handsOnPractice.map((item) =>
          item.url ? (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.ariaLabel || `View ${item.title}`}
              className="group block rounded-2xl -mx-3 px-3 py-2 min-h-[44px] sm:min-h-0 transition-colors duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.025] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/35"
            >
              <PracticeEntryContent item={item} arrowMotion={arrowMotion} />
            </a>
          ) : (
            <div key={item.id} className="py-2">
              <PracticeEntryContent item={item} arrowMotion={arrowMotion} />
            </div>
          )
        )}
      </div>
    </section>
  );
}
