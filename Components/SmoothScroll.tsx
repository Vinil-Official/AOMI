"use client";

import { ReactLenis } from "lenis/react";

export default function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        smoothWheel: true,
        lerp: 0.1,
        wheelMultiplier: 0.8,
        syncTouch: false,
      }}
    />
  );
}