"use client";

/**
 * Point d'entrée unique de GSAP.
 *
 * Tous les composants importent `gsap` et `ScrollTrigger` d'ici, jamais
 * de "gsap" directement : l'enregistrement des plugins doit se faire une
 * seule fois, et seulement côté client (ScrollTrigger touche `window`
 * dès l'import).
 *
 * Plugins volontairement NON enregistrés :
 * - ScrollSmoother : le scroll fluide est confié à Lenis
 *   (components/providers/SmoothScroll). Deux moteurs de scroll fluide
 *   simultanés se battent pour le même scrollTop.
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { Observer } from "gsap/Observer";
import { Flip } from "gsap/Flip";

// Le module est un singleton : ce drapeau suffit à garantir un seul
// enregistrement, y compris sous le double montage du mode strict.
let registered = false;

if (typeof window !== "undefined" && !registered) {
  registered = true;
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, Observer, Flip);

  // Les courbes de la DA, nommées, pour les utiliser en chaîne dans GSAP.
  CustomEase.create("cine", "0.22, 1, 0.36, 1");
  CustomEase.create("outExpo", "0.16, 1, 0.3, 1");
  CustomEase.create("inOutQuint", "0.65, 0, 0.35, 1");

  gsap.defaults({ ease: "cine", duration: 1.1 });

  // Les scènes sont construites en vh/svh : un recalcul au redimensionnement
  // horizontal suffit, on ignore la barre d'adresse mobile qui ne fait varier
  // que la hauteur et provoquerait des sauts en plein scroll.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger, SplitText, CustomEase, Observer, Flip };
export { useGSAP } from "@gsap/react";
