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

function renderSignatureTextWithLiftedInitial(text) {
  if (!text) return null;
  return (
    <>
      <span className="perched-initial-p">{text[0]}</span>
      {text.slice(1)}
    </>
  );
}

function ResponsiveSignatureText() {
  return (
    <>
      <span className="sm:hidden">{renderSignatureTextWithLiftedInitial(personalInfo.mobilePerchedName)}</span>
      <span className="hidden sm:inline">{renderSignatureTextWithLiftedInitial(personalInfo.perchedName)}</span>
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
        className={`${anchorClasses} -top-[1px] z-[5]`}
      >
        <motion.div
          className="perched-refraction-wrap"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.93 }}
          animate={
            !isVisible
              ? { opacity: 0 }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: shouldReduceMotion ? 0.25 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="perched-rim-clip-below">
            <div className="perched-scroll-recede-refraction relative">
              {/* Crisp descender shown during Act 1 before slab rises, fading cleanly via opacity */}
              <motion.span
                className="perched-script-refraction block font-normal text-center leading-none tracking-normal whitespace-nowrap"
                initial={{ opacity: 0.86 }}
                animate={{ opacity: isSlabOrLight && !shouldReduceMotion ? 0 : 0.86 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.25 }
                    : { duration: 0.42, delay: isSlabOrLight ? 0.58 : 0, ease: 'easeOut' }
                }
              >
                <ResponsiveSignatureText />
              </motion.span>

              {/* Static pre-blurred behind-glass layer revealed via GPU opacity (zero filter shader interpolation) */}
              {!shouldReduceMotion && (
                <motion.span
                  className="perched-script-refraction perched-refraction-frosted absolute inset-0 block font-normal text-center leading-none tracking-normal whitespace-nowrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isSlabOrLight ? 0.72 : 0 }}
                  transition={{ duration: 0.42, delay: isSlabOrLight ? 0.58 : 0, ease: 'easeOut' }}
                >
                  <ResponsiveSignatureText />
                </motion.span>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`${anchorClasses} -top-[1px] z-30`}>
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
        <div className="perched-rim-clip-above">
          <div className="perched-scroll-recede-ink">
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
        </div>
      </motion.div>
    </div>
  );
}
