import React from 'react';
import SectionHeader from '../layout/SectionHeader';
import { metrics } from '../../data/portfolio-content';

/**
 * Telemetry Metrics Bar
 * High-density monospace engineering telemetry numbers.
 */
export default function Metrics() {
  return (
    <section className="relative">
      <SectionHeader number="03" title="TELEMETRY" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        {metrics.map((item, index) => (
          <div
            key={index}
            className="glass-sub-card p-3.5 sm:p-4 flex flex-col justify-between"
          >
            <span className="font-mono text-xs text-zinc-500 tracking-wider">
              VAL_0{index + 1}
            </span>
            <div className="my-1.5">
              <span className="font-mono text-xl sm:text-2xl font-semibold text-zinc-100 tracking-tight">
                {item.value}
              </span>
            </div>
            <span className="font-mono text-[10px] sm:text-[11px] text-zinc-400 uppercase tracking-wider leading-tight">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
