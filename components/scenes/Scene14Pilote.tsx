"use client";

import { motion, useTransform } from "motion/react";
import { useSceneProgress } from "@/components/motion/useSceneProgress";
import { SceneShell } from "@/components/ui/SceneShell";
import { ArchStructure } from "@/components/art/ArchStructure";
import {
  Action,
  BrandMark,
  Kicker,
  Meta,
  Status,
  Wordmark,
} from "@/components/ui/primitives";
import { CONTACT } from "@/lib/contact";
import type { SceneProps } from "@/types/scene";

/**
 * Les quatre phases du chantier pilote.
 *
 * Ce ne sont plus quatre verbes génériques : ce sont les semaines, les
 * livrables et les jalons de l'offre réelle. Un prospect qui arrive ici
 * doit pouvoir se représenter ce qu'il signe, pas une intention.
 *
 * Les six semaines du programme sont regroupées en quatre phases : une
 * colonne par semaine donnerait un diagramme de Gantt, et la scène de
 * conclusion doit rester une conclusion.
 */
const PHASES = [
  {
    n: "01",
    weeks: "Semaines 1–2",
    title: "Comprendre",
    body: "Entretien métier, inventaire documentaire, règles de confidentialité, référentiel du chantier.",
    deliverables: "L01 Dossier de cadrage · L02 Référentiel documentaire",
    milestone: "J01 — Validation du périmètre",
  },
  {
    n: "02",
    weeks: "Semaine 3",
    title: "Construire",
    body: "Extraction des informations, rapprochement contractuel, restitution des passages sources.",
    deliverables: "L03 Prototype d'analyse",
    milestone: "J02 — Démonstration sur vos cas historiques",
  },
  {
    n: "03",
    weeks: "Semaine 4",
    title: "Outiller",
    body: "Échéances vérifiées, alertes, brouillons et tableau de suivi dans une interface utilisable.",
    deliverables: "L04 Interface opérationnelle",
    milestone: "J03 — Ouverture des tests",
  },
  {
    n: "04",
    weeks: "Semaines 5–6",
    title: "Éprouver et décider",
    body: "Tests sur vos documents, mesure des résultats, correction des écarts, bilan.",
    deliverables: "L05 Registre de tests · L06 Rapport final · L07 Proposition de déploiement",
    milestone: "J04 — Décision conjointe",
  },
];

/**
 * SCÈNE 14 — CONSTRUISONS VOTRE SOLUTION
 *
 * La structure de l'ouverture revient, en mode `converge` : les niveaux
 * qui s'étaient écartés au début se rassemblent. La fin répond au début
 * avec le même objet, et c'est ce qui donne au récit sa fermeture.
 *
 * État de départ complet, exigence du cahier des charges : titre,
 * quatre étapes et appel à l'action sont visibles d'emblée. Le prospect
 * peut écrire à POWAMEKKA sans attendre la fin d'une animation.
 */
export function Scene14Pilote({ meta }: SceneProps) {
  // Pas d'épinglage ici, contrairement aux autres scènes cinématiques.
  // Cette scène porte le programme complet du pilote : sur un portable
  // de 756 px de haut, son contenu dépassait le plan épinglé et le titre
  // se retrouvait coupé. Un plan épinglé impose une hauteur fixe ; une
  // conclusion doit pouvoir respirer. La convergence de la structure est
  // donc pilotée par la traversée de la scène, et la hauteur suit le
  // contenu quel que soit l'écran.
  const { ref, progress } = useSceneProgress({
    pin: false,
    start: "top bottom",
    end: "bottom top",
  });

  const artOpacity = useTransform(progress, [0, 0.4], [0.5, 1]);

  return (
    <SceneShell
      meta={meta}
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden py-28"
    >
      <>
        {/* La structure, en fond. Décorative ici : l'information est dans
            le texte, posé par-dessus. */}
        <motion.div
          aria-hidden
          style={{ opacity: artOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <ArchStructure
            progress={progress}
            mode="converge"
            className="h-auto w-[min(92vw,720px)]"
          />
        </motion.div>

        <div className="wrap relative w-full space-y-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
            <div className="space-y-6">
              <Kicker>13 / Collaboration</Kicker>
              {/* Césure après « Commençons » : « Commençons par » ne tient
                  pas sur une ligne à cette taille, et « par » se retrouvait
                  seul sur la sienne. */}
              <h2 className="font-display text-display text-balance text-ink">
                Commençons
                <br />
                par un chantier.
              </h2>
            </div>
            <div className="space-y-4">
              <p className="text-title leading-snug text-ink-soft">
                Six semaines, quatre jalons, un bilan présenté sans fard. À la
                fin, vous décidez d&apos;étendre ou d&apos;arrêter.
              </p>
              <Meta>
                Le calendrier démarre après contractualisation et réception des
                documents.
              </Meta>
            </div>
          </div>

          {/* Réserve sur le calendrier (mission 08, section 00) : la
              charge réelle estimée (54 à 105 JH) dépasse la capacité
              d'une personne sur six semaines (≈30 JH). Tant que le
              cadrage et la preuve de faisabilité n'ont pas confirmé une
              durée réelle, ce calendrier reste une hypothèse — jamais
              un engagement ferme lu sans réserve à l'écran. */}
          <Status level="alert" className="w-fit">
            Calendrier indicatif — à confirmer après cadrage
          </Status>

          <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {PHASES.map((s) => (
              <li key={s.n} className="flex flex-col gap-3 bg-paper p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <Meta>{s.n}</Meta>
                  <Meta>{s.weeks}</Meta>
                </div>
                <h3 className="font-mono text-kicker uppercase tracking-[0.15em] text-accent">
                  {s.title}
                </h3>
                <p className="text-base leading-relaxed text-ink-soft">
                  {s.body}
                </p>
                <div className="mt-auto space-y-2 border-t border-line pt-3">
                  <Meta className="text-ink-soft">{s.deliverables}</Meta>
                  <Meta className="text-accent">{s.milestone}</Meta>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <Action href={CONTACT.mailto} className="rounded-full">Échangeons sur votre projet</Action>
            <a href="/documents/synthese" className="apple-button">Lire la synthèse exécutive →</a>
            <a href="/documents/chantier-pilote" className="apple-button">Consulter le programme →</a>
            <a
              href={CONTACT.mailto}
              className="inline-block py-3 font-mono text-kicker uppercase tracking-[0.12em] text-ink-dim underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
            >
              {CONTACT.email}
            </a>
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
            <div className="flex items-center gap-3">
              <BrandMark tone="bone" size={20} />
              <Wordmark className="text-[0.95rem]" />
            </div>
            <p className="font-display text-lg italic text-ink-dim">
              Building the future of business.
            </p>
            <a
              href={CONTACT.site}
              rel="noreferrer"
              className="inline-block py-3 font-mono text-kicker uppercase tracking-[0.12em] text-ink-dim transition-colors hover:text-accent"
            >
              powamekka.com
            </a>
          </footer>
        </div>
      </>
    </SceneShell>
  );
}
