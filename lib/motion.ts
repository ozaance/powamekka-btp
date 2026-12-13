/**
 * Tokens de mouvement — source unique pour GSAP et pour Motion.
 * Les mêmes courbes et durées qu'en CSS (app/globals.css), afin qu'une
 * transition CSS et une timeline GSAP ne se contredisent jamais.
 */

/** Courbes en tableau de points de contrôle, consommables par Motion. */
export const EASE = {
  cine: [0.22, 1, 0.36, 1],
  out: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const;

/** Mêmes courbes au format GSAP. */
export const GSAP_EASE = {
  cine: "cubic-bezier(0.22, 1, 0.36, 1)",
  out: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
} as const;

/** Durées en secondes (GSAP / Motion). Le CSS porte les mêmes en `s`. */
export const DUR = {
  fast: 0.3,
  base: 0.6,
  slow: 1.1,
  cine: 1.6,
} as const;

/** Décalages de cascade pour les révélations groupées. */
export const STAGGER = {
  tight: 0.05,
  base: 0.09,
  loose: 0.16,
} as const;

/** Distances de translation, en px. Volontairement courtes : la DA est sobre. */
export const SHIFT = {
  sm: 12,
  md: 24,
  lg: 48,
} as const;

/** Variants Motion réutilisables pour les révélations simples. */
export const revealVariants = {
  hidden: { opacity: 0, y: SHIFT.md },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.slow, ease: EASE.cine },
  },
} as const;

export const lineVariants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: DUR.slow, ease: EASE.cine },
  },
} as const;
