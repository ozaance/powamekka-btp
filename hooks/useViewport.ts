"use client";

import { useSyncExternalStore } from "react";

/**
 * Dimensions du viewport, réactives.
 *
 * Nécessaire dès qu'une animation doit respecter un rapport d'image :
 * Motion interpole deux bornes en gardant l'unité de la borne d'arrivée.
 * Une plage `["34.8vw", "100svh"]` ne produit donc pas 34.8vw au départ
 * mais 34.8svh, et le cadre perd son 16/9. On calcule donc les bornes
 * dans une seule et même unité, à partir des dimensions réelles.
 *
 * Le serveur reçoit une taille de bureau par défaut : les scènes sont
 * dessinées grand écran d'abord, et la vraie mesure arrive à
 * l'hydratation, avant toute animation.
 */

const SERVER_SIZE = { width: 1440, height: 900 };

let cache = SERVER_SIZE;

function subscribe(onChange: () => void) {
  const handler = () => {
    cache = { width: window.innerWidth, height: window.innerHeight };
    onChange();
  };
  window.addEventListener("resize", handler, { passive: true });
  window.addEventListener("orientationchange", handler);
  return () => {
    window.removeEventListener("resize", handler);
    window.removeEventListener("orientationchange", handler);
  };
}

function getSnapshot() {
  // L'objet doit être stable entre deux lectures identiques, sinon
  // useSyncExternalStore boucle.
  if (cache.width !== window.innerWidth || cache.height !== window.innerHeight) {
    cache = { width: window.innerWidth, height: window.innerHeight };
  }
  return cache;
}

function getServerSnapshot() {
  return SERVER_SIZE;
}

export function useViewport() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
