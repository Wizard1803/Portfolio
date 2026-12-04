import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '../../data/portfolio-content';

const SIGNATURE_SIZE_CLASS = 'font-purgatory text-[clamp(2.55rem,6vw,5.4rem)]';
const SIGNATURE_NUDGE_EM = -0.01;

/**
 * Measures the exact resting baseline of Purgatory inside the live DOM box
 * paired with lowercase 'uma' ink drop so letters sit flush on the glass border.
 */
function measureDomBaselineRimPercent(el, baselineEl) {
  if (!el || !baselineEl || typeof document === 'undefined') return null;

  const rect = el.getBoundingClientRect();
  const baseRect = baselineEl.getBoundingClientRect();
  if (!rect.height) return null;

  const domBaselineY = baseRect.bottom - rect.top;

  let flatDrop = 0;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const style = window.getComputedStyle(el);

  if (ctx) {
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    flatDrop = ctx.measureText('uma').actualBoundingBoxDescent || 0;
  }

  const fontSizePx = parseFloat(style.fontSize) || 16;
  const rimPx = domBaselineY + flatDrop + SIGNATURE_NUDGE_EM * fontSizePx;
  const pct = Math.min(130, Math.max(45, (rimPx / rect.height) * 100));
  return `${pct.toFixed(2)}%`;
}

function ResponsiveSignatureText() {
  return (
    <>
      <span className="sm:hidden">{personalInfo.mobilePerchedName}</span>
      <span className="hidden sm:inline">{personalInfo.perchedName}</span>
    </>
  );
}

/**
 * Perched Signature Component (Purgatory)
 * Transitions smoothly across explicit stages ('waiting' -> 'name' -> 'slab' -> 'light').
 */
export default function PerchedSignature({
  layer = 'ink',
  stage = 'waiting',
  onFontReady,
  onRimMeasure,
}) {
  const textRef = useRef(null);
  const baselineRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isRefraction = layer === 'refraction';

  useEffect(() => {
    if (isRefraction || !onRimMeasure) return undefined;

    let cancelled = false;
    let rafId = null;

    const markReadyAndMeasure = () => {
      if (cancelled || !textRef.current || !baselineRef.current) return;
      const measured = measureDomBaselineRimPercent(textRef.current, baselineRef.current);
      if (measured) onRimMeasure(measured);
      onFontReady?.(true);
    };

    const scheduleMeasure = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(markReadyAndMeasure);
    };

    if (typeof document !== 'undefined' && document.fonts?.load) {
      document.fonts.load('400 16px Purgatory').then(scheduleMeasure).catch(scheduleMeasure);
    } else {
      scheduleMeasure();
    }

    const fallbackTimer = setTimeout(scheduleMeasure, 600);
    document.fonts?.addEventListener?.('loadingdone', scheduleMeasure);

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(scheduleMeasure)
      : null;
    if (observer && textRef.current) {
      observer.observe(textRef.current);
    }

    return () => {
      cancelled = true;
      clearTimeout(fallbackTimer);
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.fonts?.removeEventListener?.('loadingdone', scheduleMeasure);
      observer?.disconnect();
    };
  }, [isRefraction, onFontReady, onRimMeasure]);

  const anchorClasses = `${SIGNATURE_SIZE_CLASS} perched-signature-anchor pointer-events-none select-none`;
  const isVisible = stage !== 'waiting';
  const isSlabOrLight = stage === 'slab' || stage === 'light';
  const isLight = stage === 'light';

  if (isRefraction) {
    return (
      <div
        aria-hidden="true"
        className={`${anchorClasses} perched-anchor-refraction -top-[1px] z-20`}
      >
        <motion.div
          className="perched-refraction-wrap"
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  scale: 0.93,
                  filter: 'blur(0px) drop-shadow(0 0 0px rgba(255,255,255,0))',
                }
          }
          animate={
            !isVisible
              ? { opacity: 0 }
              : shouldReduceMotion
                ? { opacity: 0.54 }
                : {
                    opacity: isSlabOrLight ? 0.54 : 0.86,
                    scale: 1,
                    filter: isSlabOrLight
                      ? 'blur(2.4px) drop-shadow(0 0 10px rgba(255,255,255,0.52))'
                      : 'blur(0px) drop-shadow(0 0 0px rgba(255,255,255,0))',
                  }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.25 }
              : isSlabOrLight
                ? {
                    opacity: { duration: 0.42, delay: 0.58, ease: 'easeOut' },
                    filter: { duration: 0.42, delay: 0.58, ease: [0.22, 1, 0.36, 1] },
                    scale: { duration: 0.65 },
                  }
                : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div className="perched-scroll-recede">
            <span className="perched-script-refraction block font-normal text-center leading-none tracking-normal whitespace-nowrap">
              <ResponsiveSignatureText />
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`${anchorClasses} perched-anchor-ink -top-[1px] z-30`}>
      <motion.div
        className="perched-ink-wrap"
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.93 }}
        animate={
          !isVisible
            ? { opacity: 0 }
            : shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: isLight ? 1 : 0.86, scale: 1 }
        }
        transition={{ duration: shouldReduceMotion ? 0.25 : 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="perched-scroll-recede">
          <h1
            ref={textRef}
            aria-label={personalInfo.perchedName}
            className="perched-script-name font-normal text-center leading-none tracking-normal whitespace-nowrap"
          >
            <ResponsiveSignatureText />
            <span
              ref={baselineRef}
              aria-hidden="true"
              style={{ display: 'inline-block', width: 0, height: 0, verticalAlign: 'baseline' }}
            />
          </h1>
        </div>
      </motion.div>
    </div>
  );
}
