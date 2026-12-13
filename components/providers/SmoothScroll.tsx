"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Scroll fluide global, synchronisé avec ScrollTrigger.
 *
 * Le point délicat : Lenis et ScrollTrigger doivent avancer dans la même
 * frame, sinon les scènes pinnées tremblent. On coupe donc le rAF interne
 * de Lenis (`autoRaf: false`) et on le fait avancer depuis le ticker GSAP,
 * qui est aussi celui qui met ScrollTrigger à jour.
 *
 * Si l'utilisateur a demandé moins d'animation, Lenis n'est pas monté du
 * tout : le scroll natif reprend la main, ScrollTrigger continue de
 * fonctionner normalement.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      // Interpolation plutôt que durée fixe : la décélération reste
      // naturelle quelle que soit l'amplitude du geste.
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      // Sur mobile on laisse l'inertie native : la synchroniser donne une
      // sensation caoutchouteuse et casse le pull-to-refresh.
      syncTouch: false,
      autoRaf: false,
      // Lenis gère les ancres #id pour que le chapitrage soit fluide.
      anchors: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Exposé pour le chapitrage et les scènes qui doivent couper le scroll
    // pendant une séquence (verrouillage de plan).
    window.__lenis = lenis;

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [reduced]);

  return <>{children}</>;
}
