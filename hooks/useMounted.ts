"use client";

import { useSyncExternalStore } from "react";

/** Abonnement vide : la valeur ne change jamais après l'hydratation. */
const subscribe = () => () => {};

/**
 * `false` au rendu serveur et au premier rendu client, `true` ensuite.
 *
 * À n'utiliser que pour les cas où le balisage serveur ne peut pas
 * coïncider avec le balisage client — typiquement une figure dont les
 * attributs sont pilotés par des `MotionValue`, que Motion sérialise
 * avec une précision différente de part et d'autre.
 *
 * Écrit avec `useSyncExternalStore` et non `useEffect` + `setState` :
 * c'est exactement la distinction serveur/client que ce hook exprime, et
 * cela évite le rendu en cascade d'une mise à jour d'état depuis un effet.
 */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
