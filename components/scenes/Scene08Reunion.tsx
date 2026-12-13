"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { useSceneProgress } from "@/components/motion/useSceneProgress";
import { SceneShell, Stage } from "@/components/ui/SceneShell";
import { Waveform } from "@/components/art/figures";
import {
  Disclaimer,
  Kicker,
  Meta,
  ScopeTag,
  Status,
} from "@/components/ui/primitives";
import type { SceneProps } from "@/types/scene";

const CHAIN = ["Enregistrement", "Transcription", "Compte rendu", "Actions"];

/**
 * SCÈNE 08 — DE LA PAROLE À L'ACTION
 *
 * État de départ complet : la chaîne, la transcription et l'action
 * extraite sont déjà toutes à l'écran. Le mécanisme se comprend sans
 * bouger d'un pixel.
 *
 * Le scroll ne révèle rien : il fait coucher l'onde audio en lignes de
 * texte. C'est la transformation elle-même qui est animée, pas
 * l'apparition de l'information.
 */
export function Scene08Reunion({ meta }: SceneProps) {
  const { ref, progress } = useSceneProgress({ pin: true });

  // La chaîne s'éclaire au rythme de la transformation.
  const stage = useTransform(progress, [0, 1], [0, CHAIN.length]);

  return (
    <SceneShell meta={meta} ref={ref}>
      <Stage>
        <div className="wrap grid w-full items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="space-y-7">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Kicker>07 / Assistant de réunion</Kicker>
              {meta.scope ? <ScopeTag scope={meta.scope} /> : null}
            </div>

            <h2 className="font-display text-display text-balance text-ink">
              Concentrez-vous sur le chantier.
              <br />
              L&apos;assistant structure les échanges.
            </h2>

            <p className="max-w-xl text-title leading-snug text-ink-soft">
              Transformez une réunion autorisée en compte rendu, décisions et
              actions à suivre.
            </p>

            <ChainIndicator stage={stage} />

            <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
              Retrouvez les décisions, les demandes techniques et les échéances
              sans devoir reconstituer chaque échange de mémoire.
            </p>

            <Disclaimer className="max-w-xl">
              Enregistrement soumis aux conditions légales et à l&apos;information
              des participants.
            </Disclaimer>
          </div>

          {/* La transformation */}
          <div className="space-y-px bg-line">
            <div className="space-y-4 bg-paper p-5 sm:p-6">
              <Meta>Réunion hebdomadaire · extrait</Meta>
              <Waveform progress={progress} className="h-auto w-full" />
            </div>

            <div className="space-y-3 bg-paper p-5 sm:p-6">
              <Meta>Transcription</Meta>
              <p className="text-lg leading-relaxed text-ink-soft">
                « Transmettre la fiche technique du produit d&apos;étanchéité
                avant jeudi. »
              </p>
            </div>

            <div className="space-y-4 bg-paper p-5 sm:p-6">
              <Meta>Action extraite</Meta>
              <p className="text-title leading-snug text-ink">
                Transmettre la fiche technique
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Status level="neutral">Responsable : lot revêtements</Status>
                <Status level="alert">Échéance : jeudi</Status>
              </div>
            </div>
          </div>
        </div>
      </Stage>
    </SceneShell>
  );
}

/** Les quatre maillons de la chaîne, qui s'éclairent au scroll. */
function ChainIndicator({ stage }: { stage: MotionValue<number> }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-5 gap-y-3">
      {CHAIN.map((step, i) => (
        <ChainStep key={step} label={step} index={i} stage={stage} />
      ))}
    </ol>
  );
}

/** Un maillon. Composant séparé : `useTransform` ne peut pas être
 *  appelé dans une boucle de rendu. */
function ChainStep({
  label,
  index,
  stage,
}: {
  label: string;
  index: number;
  stage: MotionValue<number>;
}) {
  const opacity = useTransform(stage, [index - 0.5, index + 0.5], [0.42, 1]);

  return (
    <li className="flex items-center gap-5">
      <motion.span
        style={{ opacity }}
        className="font-mono text-kicker uppercase tracking-[0.12em] text-accent"
      >
        {label}
      </motion.span>
      {index < CHAIN.length - 1 ? (
        <span aria-hidden className="h-px w-6 bg-line-strong" />
      ) : null}
    </li>
  );
}
