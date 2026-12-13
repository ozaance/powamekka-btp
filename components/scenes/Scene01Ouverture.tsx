"use client";

import { motion, useTransform } from "motion/react";
import { useSceneProgress } from "@/components/motion/useSceneProgress";
import { SceneShell, Stage } from "@/components/ui/SceneShell";
import { ArchStructure } from "@/components/art/ArchStructure";
import { Kicker, Meta } from "@/components/ui/primitives";
import type { SceneProps } from "@/types/scene";

/**
 * SCÈNE 01 — OUVERTURE
 *
 * État de départ complet : titre, sous-titre, marque, navigation et
 * structure sont tous visibles avant le moindre défilement. Le scroll
 * n'ajoute aucune information — il sépare les niveaux de la structure et
 * fait apparaître les liens, ce qui prépare la thèse sans la dire.
 */
export function Scene01Ouverture({ meta }: SceneProps) {
  const { ref, progress } = useSceneProgress({ pin: true });

  // Le texte se retire très légèrement pendant que la structure s'ouvre :
  // le regard passe de la promesse à l'objet, sans rien perdre.
  const textX = useTransform(progress, [0, 1], [0, -18]);
  const artScale = useTransform(progress, [0, 1], [1, 1.06]);

  return (
    <SceneShell meta={meta} ref={ref}>
      <Stage>
        <div className="wrap grid w-full items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <motion.div style={{ x: textX }} className="space-y-7">
            {/* La marque n'est pas reprise ici : la barre d'actes la porte
                en permanence, trois centimètres au-dessus. Deux fois le
                même bloc de marque, c'est une faute, pas une signature. */}
            <Kicker>Powamekka / Présentation privée</Kicker>

            <h1 className="font-display text-hero text-balance text-ink">
              Vos chantiers avancent.
              <br />
              Vos intérêts restent protégés.
            </h1>

            <p className="max-w-xl text-title leading-snug text-ink-soft">
              Un assistant intelligent conçu pour anticiper les risques,
              simplifier vos opérations et préserver la maîtrise de vos
              marchés.
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
              <a
                href="#quotidien"
                className="group inline-flex items-center gap-3 border-b border-accent pt-3 pb-3 font-mono text-kicker uppercase tracking-[0.15em] text-accent"
              >
                Découvrir la solution
                <span
                  aria-hidden
                  className="transition-transform duration-500 ease-[var(--ease-cine)] group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
              <Meta>Concept &amp; démonstration</Meta>
            </div>

            <p className="font-display text-lg italic text-ink-dim">
              Building the future of business.
            </p>
          </motion.div>

          <motion.div
            style={{ scale: artScale }}
            className="hidden w-full md:block"
          >
            <ArchStructure
              progress={progress}
              mode="open"
              showLabels
              className="h-auto w-full max-w-[460px]"
            />
          </motion.div>
        </div>
      </Stage>
    </SceneShell>
  );
}
