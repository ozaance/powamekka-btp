"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { DUR, STAGGER } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SplitLinesProps = {
  children: React.ReactNode;
  className?: string;
  /** Découpe par lignes (défaut), par mots, ou par caractères. */
  by?: "lines" | "words" | "chars";
  delay?: number;
  stagger?: number;
  /** Position de déclenchement ScrollTrigger. */
  start?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
};

/**
 * Texte révélé ligne par ligne derrière un masque.
 *
 * SplitText reconstruit le DOM du texte : on l'instancie après montage,
 * dans un contexte GSAP, et on le revert au démontage pour que React
 * retrouve son arbre d'origine. `autoSplit` redécoupe au redimensionnement
 * et au chargement des polices — sans quoi les lignes sont calculées sur
 * la police de secours et le masque coupe au mauvais endroit.
 */
export function SplitLines({
  children,
  className,
  by = "lines",
  delay = 0,
  stagger = STAGGER.base,
  start = "top 82%",
  as: Tag = "p",
}: SplitLinesProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;

      const split = SplitText.create(ref.current, {
        type: by,
        // Chaque unité reçoit un parent en overflow hidden : c'est lui qui
        // fait le masque. Sans ça, les lignes se chevauchent en sortant.
        mask: by,
        linesClass: "pwmk-line",
        autoSplit: true,
        onSplit: (self) => {
          const el = ref.current;
          if (!el) return;

          // Si le titre est DÉJÀ passé sous la ligne de déclenchement au
          // moment où le découpage a lieu, on le pose directement dans son
          // état final, sans animation.
          //
          // Sans cela, le titre reste invisible : le découpage n'arrive
          // qu'au chargement des polices, et un ScrollTrigger créé après
          // coup sur une position déjà dépassée ne rejoue pas son entrée.
          // C'est exactement ce qui se produit quand on saute à une scène
          // par la navigation d'actes — c'est-à-dire l'usage normal en
          // rendez-vous. Un titre ne doit jamais dépendre d'une animation
          // qui a bien voulu se déclencher.
          const seuil = window.innerHeight * 0.82;
          if (el.getBoundingClientRect().top < seuil) {
            gsap.set(self[by], { yPercent: 0 });
            return;
          }

          return gsap.from(self[by], {
            yPercent: 110,
            duration: DUR.slow,
            stagger,
            delay,
            ease: "cine",
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
          });
        },
      });

      return () => {
        split.revert();
      };
    },
    { scope: ref, dependencies: [reduced, by] },
  );

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={cn("[&_.pwmk-line]:overflow-hidden", className)}
    >
      {children}
    </Tag>
  );
}

/** Déclenche un recalcul global — à appeler après un changement de layout. */
export function refreshScrollScenes() {
  ScrollTrigger.refresh();
}
