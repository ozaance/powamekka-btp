"use client";

import { useSyncExternalStore } from "react";

/**
 * Lecture réactive d'une media query, côté client.
 *
 * Utile quand une valeur d'animation — et non une simple classe — doit
 * changer selon la taille d'écran : Tailwind ne peut rien pour une plage
 * passée à `useTransform`.
 *
 * Renvoie `false` au rendu serveur : les scènes doivent donc être
 * dessinées pour le cas « grand écran » par défaut.
 */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Seuils de la présentation, alignés sur ceux de Tailwind. */
export const useIsCompact = () => useMediaQuery("(max-width: 767px)");
