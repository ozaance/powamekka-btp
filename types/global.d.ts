import type Lenis from "lenis";

declare global {
  interface Window {
    /**
     * Instance Lenis courante, posée par components/providers/SmoothScroll.
     * Absente si l'utilisateur a demandé moins d'animation.
     */
    __lenis?: Lenis;
  }
}

export {};
