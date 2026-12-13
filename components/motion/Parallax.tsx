"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type ParallaxProps = {
  children: React.ReactNode;
  className?: string;
  /**
   * Amplitude du décalage, en pourcentage de la hauteur de l'élément.
   * Négatif = l'élément monte plus vite que la page.
   */
  amount?: number;
  axis?: "y" | "x";
};

/**
 * Décalage parallaxe au scroll, scrubbé.
 *
 * Volontairement discret par défaut (12 %) : la DA repose sur la justesse
 * des alignements, qu'un parallaxe trop marqué détruirait.
 */
export function Parallax({
  children,
  className,
  amount = 12,
  axis = "y",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;

      const prop = axis === "y" ? "yPercent" : "xPercent";

      gsap.fromTo(
        ref.current,
        { [prop]: -amount / 2 },
        {
          [prop]: amount / 2,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [reduced, amount, axis] },
  );

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
