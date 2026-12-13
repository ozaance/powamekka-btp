import { useEffect, useLayoutEffect } from "react";

/**
 * `useLayoutEffect` côté client, `useEffect` côté serveur.
 * Évite l'avertissement React au rendu serveur tout en gardant la mesure
 * synchrone dont GSAP a besoin avant la première peinture.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
