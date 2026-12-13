"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

/** Au rendu serveur on suppose le mouvement autorisé ; la vraie valeur
 *  arrive à l'hydratation. */
function getServerSnapshot() {
  return false;
}

/**
 * Suit la préférence système de réduction du mouvement, et réagit si
 * elle change en cours de session.
 *
 * `useSyncExternalStore` plutôt qu'un `useEffect` + `setState` : la
 * préférence est un état externe, et la lire ainsi évite le rendu en
 * cascade d'une mise à jour d'état depuis un effet.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
