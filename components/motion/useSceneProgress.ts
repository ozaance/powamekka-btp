"use client";

import { useRef } from "react";
import { useMotionValue, type MotionValue } from "motion/react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type SceneProgressOptions = {
  /** Épingle le premier enfant du conteneur pendant toute la scène. */
  pin?: boolean;
  /** Début de la scène, syntaxe ScrollTrigger. */
  start?: string;
  /** Fin de la scène, syntaxe ScrollTrigger. */
  end?: string;
  /** Affiche les marqueurs ScrollTrigger (développement uniquement). */
  markers?: boolean;
};

/**
 * Pont entre GSAP et Motion.
 *
 * GSAP/ScrollTrigger fait ce qu'il fait le mieux — épingler une scène et
 * mesurer une progression fiable même avec du `sticky` imbriqué. Motion
 * fait ce qu'il fait le mieux — dériver des valeurs déclaratives dans le
 * rendu React. Ce hook donne une `MotionValue` 0..1 que les scènes
 * transforment avec `useTransform`, sans qu'aucune d'elles n'ait à écrire
 * de ScrollTrigger.
 *
 * Avec `prefers-reduced-motion`, aucun trigger n'est créé et la
 * progression reste figée à 0. Règle à respecter en écrivant une scène
 * scrubbée : **l'état à progression 0 doit être lisible et complet**.
 * Le scrub emmène ailleurs, il ne révèle pas l'essentiel. Sans cette
 * règle, un visiteur qui refuse le mouvement verrait un plan vide.
 * La hauteur de scroll supplémentaire est repliée en CSS
 * (app/globals.css), pour ne pas laisser deux écrans vides.
 */
export function useSceneProgress(options: SceneProgressOptions = {}): {
  ref: React.RefObject<HTMLElement | null>;
  progress: MotionValue<number>;
} {
  const { pin = true, start = "top top", end = "bottom bottom", markers } = options;

  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const compact = useMediaQuery("(max-width: 1023px), (max-height: 640px)");
  const progress = useMotionValue(0);

  useGSAP(
    () => {
      if (!ref.current) return;

      if (reduced || compact) {
        progress.set(0);
        return;
      }

      const trigger = ScrollTrigger.create({
        trigger: ref.current,
        start,
        end,
        scrub: true,
        markers,
        pin: pin ? (ref.current.firstElementChild as HTMLElement) : false,
        pinSpacing: false,
        anticipatePin: 1,
        onUpdate: (self) => progress.set(self.progress),
        // `scrub: true` ne rappelle pas onUpdate quand on dépasse la scène
        // d'un seul geste rapide : on recale les bornes explicitement.
        onLeave: () => progress.set(1),
        onLeaveBack: () => progress.set(0),
      });

      return () => trigger.kill();
    },
    { scope: ref, dependencies: [reduced, compact, pin, start, end] },
  );

  return { ref, progress };
}
