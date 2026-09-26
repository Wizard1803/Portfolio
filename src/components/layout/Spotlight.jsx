import React from 'react';

/**
 * Fixed Top-Apex Spotlight Component
 * Emits a theatrical overhead lighting cone fixed at the top of the viewport.
 * Remains completely stationary during page scrolling.
 */
export default function Spotlight() {
  return (
    <div className="spotlight-container" aria-hidden="true">
      {/* 1. Intense specular source pinpoint at ceiling apex */}
      <div className="spotlight-source-pin" />

      {/* 2. Directional volumetric light beam cone */}
      <div className="spotlight-conical-beam" />

      {/* 3. Primary wide ambient beam */}
      <div className="spotlight-apex-beam" />

      {/* 4. Secondary focal haze */}
      <div className="spotlight-focal-cone" />
    </div>
  );
}
