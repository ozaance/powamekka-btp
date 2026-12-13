import type { SceneEntry } from "@/types/scene";

import { Scene01Ouverture } from "@/components/scenes/Scene01Ouverture";
import { Scene02Quotidien } from "@/components/scenes/Scene02Quotidien";
import { Scene03Risque } from "@/components/scenes/Scene03Risque";
import { Scene04Transition } from "@/components/scenes/Scene04Transition";
import { Scene05Contrat } from "@/components/scenes/Scene05Contrat";
import { Scene06Echeances } from "@/components/scenes/Scene06Echeances";
import { Scene07Contradictions } from "@/components/scenes/Scene07Contradictions";
import { Scene08Reunion } from "@/components/scenes/Scene08Reunion";
import { Scene09Messagerie } from "@/components/scenes/Scene09Messagerie";
import { Scene10Technique } from "@/components/scenes/Scene10Technique";
import { Scene11Cockpit } from "@/components/scenes/Scene11Cockpit";
import { Scene12Extensions } from "@/components/scenes/Scene12Extensions";
import { Scene13Confiance } from "@/components/scenes/Scene13Confiance";
import { Scene14Pilote } from "@/components/scenes/Scene14Pilote";

/**
 * LE RÉCIT — Intelligence Chantier.
 *
 * Seul endroit qui décide de l'ordre, du découpage en actes, du ton et
 * de la hauteur de chaque scène. Réordonner la présentation = réordonner
 * ce tableau.
 *
 * Le champ `scope` dit si la scène montre quelque chose de compris dans
 * le chantier pilote ou une extension envisageable. Les scènes 08 et 09
 * sont marquées « extension » parce que l'offre pilote exclut
 * explicitement l'enregistrement des réunions et la connexion à la
 * messagerie : les montrer sans le dire reviendrait à vendre ce qu'on ne
 * livre pas.
 *
 * Les tons alternent délibérément : le charbon marque les trois moments
 * de bascule (ouverture, méthode, échéances) et la conclusion. Deux
 * scènes sombres consécutives écraseraient le rythme.
 *
 * Les scènes sont importées statiquement : le récit doit être prêt au
 * scroll, sans attente réseau en plein rendez-vous. Seules les
 * démonstrations sont chargées à la demande (voir lib/demos.tsx).
 */
export const scenes: SceneEntry[] = [
  /* ---------------- ACTE I — Le chantier réel ---------------- */
  {
    id: "ouverture",
    label: "Intelligence Chantier",
    kicker: "Powamekka / Présentation privée",
    act: 1,
    kind: "cinematic",
    tone: "dark",
    viewports: 2,
    component: Scene01Ouverture,
  },
  {
    id: "quotidien",
    label: "La réalité du terrain",
    kicker: "01 / Le quotidien",
    act: 1,
    kind: "cinematic",
    tone: "ivory",
    viewports: 2,
    component: Scene02Quotidien,
  },
  {
    id: "risque",
    label: "Le coût du silence",
    kicker: "02 / Le risque",
    act: 1,
    kind: "editorial",
    tone: "stone",
    viewports: 1,
    component: Scene03Risque,
  },

  /* ---------------- ACTE II — Le contrat sous contrôle ---------------- */
  {
    id: "transition",
    label: "Une autre manière de travailler",
    kicker: "03 / La méthode",
    act: 2,
    kind: "interlude",
    tone: "dark",
    viewports: 1,
    component: Scene04Transition,
  },
  {
    id: "contrat",
    scope: "pilote",
    label: "Le contrat sous contrôle",
    kicker: "04 / Vigilance contractuelle",
    act: 2,
    kind: "demo",
    tone: "ivory",
    viewports: 2,
    component: Scene05Contrat,
  },
  {
    id: "echeances",
    scope: "pilote",
    label: "Avant qu'il ne soit trop tard",
    kicker: "05 / Échéances",
    act: 2,
    kind: "demo",
    tone: "dark",
    viewports: 1,
    component: Scene06Echeances,
  },
  {
    id: "contradictions",
    scope: "pilote",
    label: "Les faits face aux écrits",
    kicker: "06 / Comparaison",
    act: 2,
    kind: "demo",
    tone: "ivory",
    viewports: 2,
    component: Scene07Contradictions,
  },

  /* ---------------- ACTE III — Un assistant au quotidien ---------------- */
  {
    id: "reunion",
    scope: "extension",
    label: "De la parole à l'action",
    kicker: "07 / Assistant de réunion",
    act: 3,
    kind: "cinematic",
    tone: "stone",
    viewports: 2,
    component: Scene08Reunion,
  },
  {
    id: "messagerie",
    scope: "extension",
    label: "Une boîte mail qui travaille",
    kicker: "08 / Messagerie",
    act: 3,
    kind: "demo",
    tone: "ivory",
    viewports: 2,
    component: Scene09Messagerie,
  },
  {
    id: "technique",
    scope: "pilote",
    label: "Le bon document",
    kicker: "09 / Documentation",
    act: 3,
    kind: "demo",
    tone: "stone",
    viewports: 1,
    component: Scene10Technique,
  },
  {
    id: "cockpit",
    scope: "pilote",
    label: "Tous vos chantiers",
    kicker: "10 / Supervision",
    act: 3,
    kind: "demo",
    tone: "ivory",
    viewports: 2,
    component: Scene11Cockpit,
  },

  /* ---------------- ACTE IV — Construire ensemble ---------------- */
  {
    id: "extensions",
    scope: "extension",
    label: "Au-delà du suivi",
    kicker: "11 / Potentiel",
    act: 4,
    kind: "editorial",
    tone: "dark",
    viewports: 1,
    component: Scene12Extensions,
  },
  {
    id: "confiance",
    label: "Vos données. Vos décisions.",
    kicker: "12 / Maîtrise",
    act: 4,
    kind: "editorial",
    tone: "ivory",
    viewports: 1,
    component: Scene13Confiance,
  },
  {
    id: "pilote",
    label: "Construisons votre solution",
    kicker: "13 / Collaboration",
    act: 4,
    kind: "cinematic",
    tone: "dark",
    // Un seul écran : la scène n'est pas épinglée, sa hauteur suit son
    // contenu. Voir le commentaire en tête de Scene14Pilote.
    viewports: 1,
    component: Scene14Pilote,
  },
];

/** Scènes effectivement jouées (les brouillons restent au dépôt). */
export const activeScenes = scenes.filter((s) => !s.draft);

/** Les quatre actes, et la scène qui ouvre chacun d'eux. */
export const ACTS = [
  { act: 1, roman: "I", label: "Le chantier réel" },
  { act: 2, roman: "II", label: "Le contrat sous contrôle" },
  { act: 3, roman: "III", label: "Un assistant au quotidien" },
  { act: 4, roman: "IV", label: "Construire ensemble" },
].map((a) => ({
  ...a,
  anchor: activeScenes.find((s) => s.act === a.act)?.id ?? "ouverture",
}));

/** Ton de chaque scène — consommé par la barre de navigation. */
export const sceneTones = activeScenes.map(({ id, tone }) => ({
  id,
  tone: tone ?? ("ivory" as const),
}));
