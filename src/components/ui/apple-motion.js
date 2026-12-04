/**
 * Shared Apple-style critically damped spring physics & gesture variants.
 */
export const APPLE_SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 36,
  mass: 0.8,
};

export const APPLE_REVEAL_SPRING = {
  type: 'spring',
  stiffness: 320,
  damping: 34,
  mass: 0.9,
};

/**
 * Parent gesture variants for interactive pills, links, and glass cards.
 */
export function getAppleInteractiveProps(
  shouldReduceMotion,
  { hoverScale = 1.02, tapScale = 0.965, hoverY = 0 } = {}
) {
  if (shouldReduceMotion) return {};

  return {
    initial: 'rest',
    animate: 'rest',
    whileHover: 'hover',
    whileTap: 'tap',
    variants: {
      rest: { scale: 1, y: 0 },
      hover: { scale: hoverScale, y: hoverY },
      tap: { scale: tapScale, y: 0 },
    },
    transition: APPLE_SPRING,
  };
}

/**
 * Child arrow micro-nudge variants synced frame-for-frame with parent spring.
 */
export function getAppleArrowProps(shouldReduceMotion) {
  if (shouldReduceMotion) return {};

  return {
    variants: {
      rest: { x: 0, y: 0 },
      hover: { x: 2, y: -2 },
      tap: { x: 1, y: -1 },
    },
    transition: APPLE_SPRING,
  };
}
