import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge ne connaît pas les tokens définis dans `@theme`
 * (app/globals.css). Sans cette extension, il range `text-kicker` dans le
 * groupe des couleurs et un `text-bronze` voisin le supprime
 * silencieusement — le surtitre perdait sa taille et son interlettrage.
 * Toute nouvelle taille ajoutée au thème doit être déclarée ici.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["kicker", "title", "display", "hero", "colossal"] },
      ],
      "font-family": [{ font: ["display", "sans", "mono"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Interpolation linéaire bornée — base de tous les scrubs manuels. */
export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Ramène une progression 0..1 sur une sous-plage [start, end] de la scène. */
export function subProgress(p: number, start: number, end: number) {
  if (end === start) return p >= end ? 1 : 0;
  return Math.min(1, Math.max(0, (p - start) / (end - start)));
}

/**
 * Interpolation par morceaux, bornée aux extrémités.
 * Reprise de la logique du site principal : on garde le calcul en JS
 * plutôt que de laisser le navigateur gérer une ViewTimeline, dont la
 * plage se décale dès qu'une scène contient un enfant `sticky`.
 */
export function lerpRange(v: number, input: number[], output: number[]) {
  const last = input.length - 1;
  if (v <= input[0]) return output[0];
  if (v >= input[last]) return output[last];

  for (let i = 0; i < last; i++) {
    if (v <= input[i + 1]) {
      const t = (v - input[i]) / (input[i + 1] - input[i] || 1);
      return output[i] + (output[i + 1] - output[i]) * t;
    }
  }
  return output[last];
}
