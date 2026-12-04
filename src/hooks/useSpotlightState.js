import { createContext, useContext } from 'react';

export const SpotlightStateContext = createContext(false);

/**
 * Returns true once the Act 3 overhead spotlight has switched on.
 */
export function useSpotlightActive() {
  return useContext(SpotlightStateContext);
}
