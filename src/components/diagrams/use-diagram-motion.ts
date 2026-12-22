"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

/** Loops run only while the diagram is on screen and the user allows motion. */
export function useDiagramMotion() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reducedMotion = useReducedMotion();
  return { ref, animate: inView && !reducedMotion };
}
