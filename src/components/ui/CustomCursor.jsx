import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const PROXIMITY_PX = 95;
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

/**
 * Hardware-plane Custom Cursor + Batched Proximity Glass Border Catch
 * Hardware SVG cursors eliminate pointer latency completely; this hook syncs
 * cached card geometry to drive subtle localized glass glow at most once per frame.
 */
export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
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
    let rectRafId = null;
    let glowRafId = null;

    const syncCardRects = () => {
      rectRafId = null;
      const cards = document.querySelectorAll('.glass-sub-card, .glass-sub-card-lit');
      cachedCards = Array.from(cards, (card) => ({
        card,
        rect: card.getBoundingClientRect(),
      }));
    };

    const scheduleRectSync = () => {
      if (rectRafId === null) {
        rectRafId = requestAnimationFrame(syncCardRects);
      }
    };

    const applyCardGlow = () => {
      glowRafId = null;
      if (!hasMoved || shouldReduceMotion || !cachedCards.length) return;

      for (const { card, rect } of cachedCards) {
        const dx = Math.max(rect.left - pointerX, 0, pointerX - rect.right);
        const dy = Math.max(rect.top - pointerY, 0, pointerY - rect.bottom);
        const dist = Math.hypot(dx, dy);

        if (dist < PROXIMITY_PX) {
          const glow = Math.max(0, 1 - dist / PROXIMITY_PX);
          card.style.setProperty('--mx', `${(pointerX - rect.left).toFixed(1)}px`);
          card.style.setProperty('--my', `${(pointerY - rect.top).toFixed(1)}px`);
          card.style.setProperty('--glow', glow.toFixed(3));
          card.dataset.glowActive = '1';
        } else if (card.dataset.glowActive === '1') {
          card.style.setProperty('--glow', '0');
          delete card.dataset.glowActive;
        }
      }
    };

    const scheduleGlowSync = () => {
      if (glowRafId === null) {
        glowRafId = requestAnimationFrame(applyCardGlow);
      }
    };

    const clearAllGlow = () => {
      for (const { card } of cachedCards) {
        if (card.dataset.glowActive === '1') {
          card.style.setProperty('--glow', '0');
          delete card.dataset.glowActive;
        }
      }
    };

    syncCardRects();

    const mutationObserver = typeof MutationObserver !== 'undefined'
      ? new MutationObserver(scheduleRectSync)
      : null;
    mutationObserver?.observe(document.body, { childList: true, subtree: true });

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(scheduleRectSync)
      : null;
    resizeObserver?.observe(document.documentElement);

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      hasMoved = true;
      if (!cachedCards.length) syncCardRects();
      scheduleGlowSync();
    };

    const handleHide = () => {
      hasMoved = false;
      clearAllGlow();
    };

    const handleScroll = () => {
      syncCardRects();
      if (hasMoved) scheduleGlowSync();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', scheduleRectSync, { passive: true });
    document.addEventListener('mouseleave', handleHide);
    window.addEventListener('blur', handleHide);

    return () => {
      root.classList.remove('has-custom-cursor');
      if (rectRafId !== null) cancelAnimationFrame(rectRafId);
      if (glowRafId !== null) cancelAnimationFrame(glowRafId);
      mutationObserver?.disconnect();
      resizeObserver?.disconnect();
      clearAllGlow();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', scheduleRectSync);
      document.removeEventListener('mouseleave', handleHide);
      window.removeEventListener('blur', handleHide);
    };
  }, [isFinePointer, shouldReduceMotion]);

  return null;
}
