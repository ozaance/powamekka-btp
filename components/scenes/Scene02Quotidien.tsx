"use client";

import { motion, useTransform } from "motion/react";
import { useSceneProgress } from "@/components/motion/useSceneProgress";
import { SceneShell, Stage } from "@/components/ui/SceneShell";
import { DocField } from "@/components/art/figures";
import { Kicker, Meta, Rule } from "@/components/ui/primitives";
import type { SceneProps } from "@/types/scene";

const LABELS = [
  "Réunions",
  "Comptes rendus",
  "Plannings",
  "CCTP",
  "Situations de travaux",
  "Sous-traitants",
];

/**
 * SCÈNE 02 — LA RÉALITÉ DU TERRAIN
 *
 * Reconnaissance. Le prospect doit voir son propre quotidien avant
 * qu'on lui propose quoi que ce soit.
 *
 * État de départ complet : les six familles de documents sont nommées et
 * visibles. Le scroll resserre le champ vers l'opération centrale — la
 * densité se ressent, elle ne s'explique pas.
 */
export function Scene02Quotidien({ meta }: SceneProps) {
  const { ref, progress } = useSceneProgress({ pin: true });

  const textOpacity = useTransform(progress, [0, 0.55, 1], [1, 1, 0.82]);

  return (
    <SceneShell meta={meta} ref={ref}>
      <Stage>
        <div className="wrap grid w-full items-center gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
          <motion.div style={{ opacity: textOpacity }} className="space-y-7">
            <Kicker>01 / Le quotidien</Kicker>

            <h2 className="font-display text-hero text-balance text-ink">
              Tout avance.
              <br />
              Tout s&apos;accumule.
            </h2>

            <p className="max-w-xl text-title leading-snug text-ink-soft">
              Réunions, comptes rendus, sous-traitants, obligations
              contractuelles et échéances.
            </p>

            <Rule className="max-w-20" tone="accent" />

            <div className="max-w-xl space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                Lorsque plusieurs chantiers avancent simultanément, chaque
                information devient une responsabilité supplémentaire.
              </p>
              <p className="text-ink">Vous ne pouvez pas être partout à la fois.</p>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
              {LABELS.map((l) => (
                <li key={l}>
                  <Meta>{l}</Meta>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="hidden w-full md:block">
            <DocField
              progress={progress}
              className="h-auto w-full max-w-[520px]"
            />
          </div>
        </div>
      </Stage>
    </SceneShell>
  );
}
