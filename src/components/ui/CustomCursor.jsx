import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const PROXIMITY_PX = 95;
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

/**
 * Hardware-plane Custom Cursor + Frame-Synced Proximity Glass Border Catch
 * Hardware SVG cursors eliminate pointer latency completely; card proximity glow
 * syncs synchronously inside Lenis's Motion-driven frame when scrolling.
 */
export default function CustomCursor({ subscribeScroll = null, isLenisActive = false }) {
  const shouldReduceMotion = useReducedMotion();
  const isLenisActiveRef = useRef(false);
  const syncOnScrollRef = useRef(null);
  const [isFinePointer, setIsFinePointer] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(FINE_POINTER_QUERY).matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;

    const mediaQuery = window.matchMedia(FINE_POINTER_QUERY);
    const syncPointerKind = (e) => setIsFinePointer(e.matches);

    mediaQuery.addEventListener?.('change', syncPointerKind);
    return () => mediaQuery.removeEventListener?.('change', syncPointerKind);
  }, []);

  useEffect(() => {
    if (!isFinePointer || typeof document === 'undefined') return undefined;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    let pointerX = -200;
    let pointerY = -200;
    let hasMoved = false;
    let cachedCards = [];
    let rectsDirty = true;
    let glowRafId = null;

    const syncCardRects = () => {
      rectsDirty = false;
      const scrollX = window.scrollX;
      const scrollY = window.scrollY;
      const cards = document.querySelectorAll('.glass-sub-card, .glass-sub-card-lit');
      cachedCards = Array.from(cards, (card) => {
        const rect = card.getBoundingClientRect();
        return {
          card,
          left: rect.left + scrollX,
          right: rect.right + scrollX,
          top: rect.top + scrollY,
          bottom: rect.bottom + scrollY,
        };
      });
    };

    const applyCardGlow = (scrollYOverride) => {
      if (glowRafId !== null) {
        cancelAnimationFrame(glowRafId);
        glowRafId = null;
      }
      if (!hasMoved || shouldReduceMotion) return;
      if (rectsDirty) syncCardRects();
      if (!cachedCards.length) return;

      const docX = pointerX + window.scrollX;
      const docY = pointerY + (typeof scrollYOverride === 'number' ? scrollYOverride : window.scrollY);

      for (const { card, left, right, top, bottom } of cachedCards) {
        const dx = Math.max(left - docX, 0, docX - right);
        const dy = Math.max(top - docY, 0, docY - bottom);
        const dist = Math.hypot(dx, dy);

        if (dist < PROXIMITY_PX) {
          const glow = Math.max(0, 1 - dist / PROXIMITY_PX);
          card.style.setProperty('--mx', `${(docX - left).toFixed(1)}px`);
          card.style.setProperty('--my', `${(docY - top).toFixed(1)}px`);
          card.style.setProperty('--glow', glow.toFixed(3));
          card.dataset.glowActive = '1';
        } else if (card.dataset.glowActive === '1') {
          card.style.setProperty('--glow', '0');
          delete card.dataset.glowActive;
        }
      }
    };

    syncOnScrollRef.current = applyCardGlow;

    const scheduleGlowSync = () => {
      if (glowRafId === null) {
        glowRafId = requestAnimationFrame(() => applyCardGlow());
      }
    };

    const markRectsDirty = () => {
      rectsDirty = true;
      if (hasMoved) scheduleGlowSync();
    };

    const clearAllGlow = () => {
      for (const { card } of cachedCards) {
        if (card.dataset.glowActive === '1') {
          card.style.setProperty('--glow', '0');
          delete card.dataset.glowActive;
        }
      }
    };

    const mutationObserver = typeof MutationObserver !== 'undefined'
      ? new MutationObserver(markRectsDirty)
      : null;
    mutationObserver?.observe(document.body, { childList: true, subtree: true });

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(markRectsDirty)
      : null;
    resizeObserver?.observe(document.documentElement);

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      hasMoved = true;
      scheduleGlowSync();
    };

    const handleHide = () => {
      hasMoved = false;
      clearAllGlow();
    };

    const handleScroll = () => {
      if (!isLenisActiveRef.current && hasMoved) scheduleGlowSync();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scrollend', markRectsDirty, { passive: true });
    window.addEventListener('resize', markRectsDirty, { passive: true });
    window.addEventListener('portfolio:layout-settled', markRectsDirty);
    document.addEventListener('mouseleave', handleHide);
    window.addEventListener('blur', handleHide);

    return () => {
      syncOnScrollRef.current = null;
      root.classList.remove('has-custom-cursor');
      if (glowRafId !== null) cancelAnimationFrame(glowRafId);
      mutationObserver?.disconnect();
      resizeObserver?.disconnect();
      clearAllGlow();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scrollend', markRectsDirty);
      window.removeEventListener('resize', markRectsDirty);
      window.removeEventListener('portfolio:layout-settled', markRectsDirty);
      document.removeEventListener('mouseleave', handleHide);
      window.removeEventListener('blur', handleHide);
    };
  }, [isFinePointer, shouldReduceMotion]);

  useEffect(() => {
    isLenisActiveRef.current = isLenisActive;
    if (!isLenisActive || !subscribeScroll || !isFinePointer || shouldReduceMotion) {
      return undefined;
    }

    const unsubscribe = subscribeScroll((scrollY) => {
      syncOnScrollRef.current?.(scrollY);
    });

    return () => {
      isLenisActiveRef.current = false;
      unsubscribe();
    };
  }, [isLenisActive, subscribeScroll, isFinePointer, shouldReduceMotion]);

  return null;
}
