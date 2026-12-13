"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { DUR, EASE, SHIFT, STAGGER } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type RevealProps = Omit<HTMLMotionProps<"div">, "variants"> & {
  /** Décalage avant la révélation, en secondes. */
  delay?: number;
  /** Translation verticale de départ, en px. */
  shift?: number;
  /** Anime chaque enfant direct en cascade plutôt que le bloc entier. */
  stagger?: boolean | number;
  /** Fraction de l'élément visible avant déclenchement (0..1). */
  amount?: number;
  as?: "div" | "section" | "li" | "p" | "span";
};

/**
 * Révélation simple à l'entrée dans le viewport.
 *
 * C'est la primitive par défaut des blocs éditoriaux. Les plans
 * cinématiques (scrub, pin) passent par GSAP — voir useSceneProgress.
 * `once: true` : en rendez-vous commercial, on remonte souvent dans la
 * présentation, et re-rejouer les apparitions donnerait un effet nerveux.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  shift = SHIFT.md,
  stagger = false,
  amount = 0.3,
  as = "div",
  ...rest
}: RevealProps) {
  // Composant polymorphe : le tuple d'union de `motion[as]` ne se résout
  // pas en un jeu de props commun, on le traite donc comme ElementType.
  const Tag = motion[as] as React.ElementType;
  const step = typeof stagger === "number" ? stagger : STAGGER.base;
  const reduced = usePrefersReducedMotion();

  // Mouvement réduit : on ne pose aucune prop d'animation. Neutraliser la
  // transition en CSS ne suffirait pas — Motion écrit `opacity: 0` en
  // style inline, et le contenu resterait invisible si l'observateur
  // d'intersection ne se déclenchait pas.
  if (reduced) {
    const Plain = as;
    return (
      <Plain className={cn(className)} {...(rest as object)}>
        {children as React.ReactNode}
      </Plain>
    );
  }

  if (stagger) {
    return (
      <Tag
        className={cn(className)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: step, delayChildren: delay },
          },
        }}
        {...rest}
      >
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      className={cn(className)}
      initial={{ opacity: 0, y: shift }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: DUR.slow, ease: EASE.cine, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Enfant d'un `<Reveal stagger>`. */
export function RevealItem({
  children,
  className,
  shift = SHIFT.sm,
  as = "div",
  ...rest
}: Omit<RevealProps, "stagger" | "amount" | "delay">) {
  const Tag = motion[as] as React.ElementType;
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    const Plain = as;
    return (
      <Plain className={cn(className)} {...(rest as object)}>
        {children as React.ReactNode}
      </Plain>
    );
  }

  return (
    <Tag
      className={cn(className)}
      variants={{
        hidden: { opacity: 0, y: shift },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: DUR.base, ease: EASE.cine },
        },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
