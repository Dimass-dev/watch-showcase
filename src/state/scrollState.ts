export type SectionKey = 'hero' | 'macro' | 'calibre' | 'editions' | 'specs';

export interface ScrollRigState {
  totalProgress: number;
  heroProgress: number;
  macroProgress: number;
  calibreProgress: number;
  editionsProgress: number;
  specsProgress: number;
  pointerX: number;
  pointerY: number;
  isLoaded: boolean;
}

/**
 * Mutable scroll state shared between GSAP ScrollTrigger callbacks and the R3F
 * `useFrame` loop. Mutating fields directly avoids React re-renders on scroll.
 */
export const scrollState: ScrollRigState = {
  totalProgress: 0,
  heroProgress: 0,
  macroProgress: 0,
  calibreProgress: 0,
  editionsProgress: 0,
  specsProgress: 0,
  pointerX: 0,
  pointerY: 0,
  isLoaded: false,
};
