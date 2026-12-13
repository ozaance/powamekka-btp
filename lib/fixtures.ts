/**
 * DONNÉES DE DÉMONSTRATION — TOUTES FICTIVES.
 *
 * Point de contrôle unique de la contrainte de confidentialité du cahier
 * des charges : aucun nom de chantier réel, aucun nom de personne,
 * aucune adresse, aucun montant de marché, aucun document confidentiel.
 * Les opérations sont nommées d'après des génériques (Horizon, Atlas,
 * Parc, Rivage, Central, Alba) et les références produit sont inventées.
 *
 * Si une donnée doit être ajoutée à une démonstration, elle passe par
 * ici. Rien ne doit être écrit en dur dans un composant.
 */

export const OPERATIONS = {
  horizon: "Résidence Horizon",
  atlas: "Résidence Atlas",
  parc: "Résidence Parc",
  rivage: "Opération Rivage",
  central: "Opération Central",
  alba: "Résidence Alba",
} as const;

/* ---------------- Démo 01 — vigilance contractuelle ---------------- */

export const contractDemo = {
  operation: OPERATIONS.horizon,
  lot: "Revêtements muraux",
  report: {
    title: "Compte rendu n°18",
    reference: "CR N°18 / RÉUNION HEBDOMADAIRE",
    before: "Prévoir une pose de faïence toute hauteur sur ",
    marked: "le retour latéral de la cloison du meuble vasque",
    after: ".",
  },
  contract: {
    title: "CCTP / Lot revêtements",
    reference: "CCTP / ARTICLE 4.2 / PAGE 18",
    before: "Faïence toute hauteur au droit de la douche et sur ",
    marked: "la paroi arrière du meuble vasque",
    after: ".",
  },
  result: {
    heading: "Anomalie potentielle",
    summary:
      "Le retour latéral demandé n'est pas identifié dans l'extrait contractuel présenté.",
    checks: [
      "Examiner les plans applicables.",
      "Vérifier les modifications contractuelles.",
      "Chiffrer la prestation.",
      "Préparer une observation écrite.",
    ],
    status: "Validation humaine requise",
  },
  draft: {
    recipient: "Maîtrise d'œuvre",
    subject: "CR n°18 — Observation sur le périmètre des prestations",
    body: `Bonjour,

À la suite de la réception du compte rendu n°18, nous souhaitons émettre une observation concernant la demande de faïence toute hauteur sur le retour latéral de la cloison du meuble vasque.

Cette prestation ne semble pas identifiée dans les extraits contractuels examinés.

Nous vous remercions de bien vouloir confirmer son périmètre et, le cas échéant, les modalités de prise en compte de son incidence financière et de son incidence sur les délais.

Cordialement.`,
  },
} as const;

/* ---------------- Démo 02 — échéances ---------------- */

export const deadlineDemo = {
  document: "CR N°18",
  operation: OPERATIONS.horizon,
  /** Délai contractuel illustratif, en heures. */
  windowHours: 48,
  steps: [
    { at: 0, label: "Réception du document", day: "Lundi", time: "09 H 00" },
    { at: 24, label: "Alerte intermédiaire", day: "Mardi", time: "09 H 00" },
    { at: 42, label: "Action prioritaire", day: "Mercredi", time: "03 H 00" },
    { at: 48, label: "Échéance de contestation", day: "Mercredi", time: "09 H 00" },
  ],
  /** Position de départ du scénario : il reste 6 h. */
  startHour: 42,
} as const;

/* ---------------- Démo 03 — comparaison ---------------- */

export const compareDemo = {
  operation: OPERATIONS.rivage,
  internal: {
    title: "Compte rendu interne",
    reference: "NOTE DE CHANTIER / ZONE B",
    before: "L'équipe de plâtrerie signale ",
    marked: "un éclairage temporaire insuffisant dans la zone B",
    after: ". Cette situation ralentit certaines interventions.",
  },
  official: {
    title: "Compte rendu officiel",
    reference: "CR DE CHANTIER / ZONE B",
    before: "Le lot plâtrerie ",
    marked: "accuse un retard dans l'avancement des travaux",
    after: " de la zone B.",
  },
  result: {
    heading: "Élément non repris",
    summary:
      "Le signalement concernant l'éclairage temporaire n'apparaît pas dans le compte rendu officiel présenté.",
    checks: [
      "Vérifier les obligations de chaque intervenant.",
      "Préparer une observation factuelle.",
    ],
    references: [
      "CCTP — Installations provisoires",
      "Historique des signalements",
      "Photographies datées",
      "Planning contractuel",
    ],
  },
  draft: {
    recipient: "Maîtrise d'œuvre",
    subject: "Zone B — Observation sur les conditions d'intervention",
    body: `Bonjour,

Nous prenons connaissance du compte rendu de chantier relatif à la zone B.

Nous souhaitons rappeler que nos équipes ont signalé des conditions d'intervention dégradées en raison d'un éclairage temporaire insuffisant sur cette zone. Ce signalement ne figure pas dans le compte rendu.

Nous vous remercions de bien vouloir faire mentionner cet élément et nous indiquer les mesures prévues.

Cordialement.`,
  },
} as const;

/* ---------------- Démo 04 — messagerie ---------------- */

export type MailStatus =
  | "Observation à préparer"
  | "Document à rechercher"
  | "À examiner";

export const mailDemo = {
  messages: [
    {
      id: "m1",
      subject: "CR n°18 — Prestations complémentaires",
      operation: OPERATIONS.horizon,
      status: "Observation à préparer" as MailStatus,
      level: "critical" as const,
      received: "Lundi · 09 H 12",
      request:
        "Une instruction du compte rendu porte sur une prestation qui ne figure pas dans les extraits contractuels examinés.",
      priority: "Échéance de contestation sous 48 h",
      documents: ["CR N°18", "CCTP / ARTICLE 4.2", "PLAN NIVEAU 2"],
      draft: {
        recipient: "Maîtrise d'œuvre",
        subject: "CR n°18 — Observation sur le périmètre des prestations",
        body: `Bonjour,

À la suite de la réception du compte rendu n°18, nous souhaitons émettre une observation concernant une prestation qui ne semble pas identifiée dans les extraits contractuels examinés.

Nous vous remercions de bien vouloir confirmer son périmètre et, le cas échéant, les modalités de prise en compte de son incidence financière et de son incidence sur les délais.

Cordialement.`,
      },
    },
    {
      id: "m2",
      subject: "Transmission de fiche technique",
      operation: OPERATIONS.atlas,
      status: "Document à rechercher" as MailStatus,
      level: "alert" as const,
      received: "Lundi · 14 H 03",
      request:
        "La maîtrise d'œuvre demande la fiche technique du système d'étanchéité utilisé dans les salles d'eau.",
      priority: "Transmission attendue avant jeudi",
      documents: ["FT SE-240 / VERSION 03", "PV DE RÉCEPTION DE SUPPORT"],
      draft: {
        recipient: "Maîtrise d'œuvre",
        subject: "Transmission — Fiche technique système d'étanchéité",
        body: `Bonjour,

Vous trouverez ci-joint la fiche technique du système d'étanchéité prévu pour les salles d'eau.

Nous restons à votre disposition pour toute précision complémentaire.

Cordialement.`,
      },
    },
    {
      id: "m3",
      subject: "Mise à jour du planning",
      operation: OPERATIONS.parc,
      status: "À examiner" as MailStatus,
      level: "neutral" as const,
      received: "Mardi · 08 H 41",
      request:
        "Une nouvelle version du planning est diffusée. Les dates d'intervention des lots suivis sont modifiées.",
      priority: "Aucune échéance contractuelle identifiée",
      documents: ["PLANNING / INDICE E", "PLANNING / INDICE D"],
      draft: {
        recipient: "Maîtrise d'œuvre",
        subject: "Planning indice E — Accusé de réception",
        body: `Bonjour,

Nous accusons réception du planning indice E.

Nous procédons à l'examen des dates d'intervention de nos lots et reviendrons vers vous si des ajustements s'avèrent nécessaires.

Cordialement.`,
      },
    },
  ],
} as const;

/* ---------------- Démo 05 — documentation ---------------- */

export const documentDemo = {
  request:
    "Merci de transmettre la fiche technique du système d'étanchéité utilisé dans les salles d'eau.",
  query: "étanchéité salles d'eau",
  library: [
    {
      id: "se240",
      title: "Système d'étanchéité SE-240",
      kind: "Fiche technique",
      version: "Version 03",
      status: "À vérifier",
      match: true,
      excerpt:
        "Système d'étanchéité liquide sous carrelage pour locaux humides privatifs. Application en deux couches croisées, bandes de renfort en angles et traversées.",
    },
    {
      id: "se180",
      title: "Système d'étanchéité SE-180",
      kind: "Fiche technique",
      version: "Version 01",
      status: "Archivé",
      match: false,
      excerpt: "",
    },
    {
      id: "pv-support",
      title: "Réception de support — Locaux humides",
      kind: "Procès-verbal type",
      version: "Version 02",
      status: "Approuvé",
      match: false,
      excerpt: "",
    },
    {
      id: "notice-pose",
      title: "Notice de pose — Faïence toute hauteur",
      kind: "Notice",
      version: "Version 04",
      status: "Approuvé",
      match: false,
      excerpt: "",
    },
  ],
  draft: {
    recipient: "Maîtrise d'œuvre",
    subject: "Transmission — Fiche technique SE-240",
    attachment: "FT_SE-240_V03.pdf",
    body: `Bonjour,

Vous trouverez ci-joint la fiche technique du système d'étanchéité prévu pour les salles d'eau.

Nous restons à votre disposition pour toute précision complémentaire.

Cordialement.`,
  },
} as const;

/* ---------------- Démo 06 — cockpit ---------------- */

export const cockpitDemo = {
  stats: [
    { label: "Chantiers actifs", value: "06" },
    { label: "Lots suivis", value: "24" },
    { label: "Points à vérifier", value: "09" },
    { label: "Échéances prioritaires", value: "03" },
  ],
  sites: [
    {
      id: "horizon",
      name: OPERATIONS.horizon,
      lots: 6,
      phase: "Second œuvre",
      alert: {
        level: "critical" as const,
        label: "Prestation supplémentaire potentielle",
        detail:
          "Une instruction du compte rendu n°18 porte sur un retour latéral non identifié dans l'extrait contractuel examiné.",
        checks: [
          "Chiffrer la prestation.",
          "Préparer une observation écrite avant l'échéance.",
        ],
        references: ["CR N°18", "CCTP / ARTICLE 4.2"],
        deadline: "Échéance dans 06 H",
      },
    },
    {
      id: "rivage",
      name: OPERATIONS.rivage,
      lots: 4,
      phase: "Plâtrerie",
      alert: {
        level: "critical" as const,
        label: "Éclairage temporaire à documenter",
        detail:
          "Le signalement des conditions d'intervention en zone B n'apparaît pas dans le compte rendu officiel.",
        checks: [
          "Rassembler les photographies datées.",
          "Préparer une observation factuelle.",
        ],
        references: ["CCTP — Installations provisoires", "Historique"],
        deadline: "À traiter cette semaine",
      },
    },
    {
      id: "atlas",
      name: OPERATIONS.atlas,
      lots: 5,
      phase: "Revêtements",
      alert: {
        level: "alert" as const,
        label: "Fiche technique demandée",
        detail:
          "La maîtrise d'œuvre attend la fiche technique du système d'étanchéité des salles d'eau.",
        checks: ["Vérifier l'indice en vigueur.", "Préparer la transmission."],
        references: ["FT SE-240 / VERSION 03"],
        deadline: "Avant jeudi",
      },
    },
    {
      id: "parc",
      name: OPERATIONS.parc,
      lots: 4,
      phase: "Menuiseries",
      alert: {
        level: "neutral" as const,
        label: "Planning indice E à examiner",
        detail:
          "Les dates d'intervention des lots suivis sont modifiées dans la dernière version du planning.",
        checks: ["Comparer les indices D et E."],
        references: ["PLANNING / INDICE E"],
        deadline: "Aucune échéance contractuelle identifiée",
      },
    },
    {
      id: "central",
      name: OPERATIONS.central,
      lots: 3,
      phase: "Gros œuvre",
      alert: {
        level: "neutral" as const,
        label: "Aucun point en attente",
        detail:
          "Les derniers comptes rendus examinés ne présentent pas d'écart avec les pièces contractuelles.",
        checks: [],
        references: [],
        deadline: "Suivi courant",
      },
    },
    {
      id: "alba",
      name: OPERATIONS.alba,
      lots: 2,
      phase: "Préparation",
      alert: {
        level: "neutral" as const,
        label: "Pièces contractuelles en cours d'intégration",
        detail:
          "Les pièces du marché sont en cours de dépôt. La surveillance sera active une fois l'intégration terminée.",
        checks: [],
        references: [],
        deadline: "Démarrage à venir",
      },
    },
  ],
} as const;
