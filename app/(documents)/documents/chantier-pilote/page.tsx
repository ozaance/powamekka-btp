import type { Metadata } from "next";
import {
  DocHeading,
  DocList,
  DocNote,
  DocSection,
  DocShell,
  DocStatement,
} from "@/components/documents/DocShell";
import { Meta } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Programme chantier pilote" };

/**
 * DOCUMENT B — FICHE CHANTIER PILOTE (mission 05)
 *
 * Remplace intégralement la version de la mission 04, qui détaillait
 * sept modules un par un et faisait 6 pages. La mission 05 les regroupe
 * en quatre familles fonctionnelles, retire le tableau de minutage
 * (prématuré avant le cadrage réel) et condense les dix-huit exclusions
 * en cinq catégories. Cible : 4 à 5 pages.
 *
 * Répond à une question précise : que comprend le projet ? Elle ne
 * cherche plus à faire décider — c'est le rôle de la fiche d'accord.
 */

const FAMILLES = [
  {
    n: "01",
    title: "Référentiel et recherche documentaire",
    body: "Constitution d'un espace organisé regroupant les documents nécessaires au suivi du chantier. Les pièces peuvent notamment comprendre les CCTP, CCAP, DPGF ou BPU, comptes rendus, ordres de service, avenants, échanges écrits transmis, fiches techniques et extraits de plans exploitables. Les documents sont associés à leurs références et à leurs versions disponibles.",
    note: "L'assistant facilite également la recherche de fiches techniques dans une bibliothèque approuvée par votre entreprise et prépare leur transmission après vérification.",
  },
  {
    n: "02",
    title: "Analyse et vigilance contractuelle",
    body: "Analyse des comptes rendus et rapprochement avec les pièces contractuelles, les notes internes et les autres documents disponibles.",
    items: [
      "Les instructions nouvelles ou potentiellement supplémentaires.",
      "Les omissions et divergences documentaires.",
      "Les observations relatives aux retards.",
      "Les demandes techniques et informations nécessitant une clarification.",
    ],
    note: "Les résultats présentent les références disponibles, les incertitudes et les éléments nécessitant une vérification. La comparaison repose sur les documents transmis ; elle ne nécessite pas l'enregistrement automatique des réunions.",
  },
  {
    n: "03",
    title: "Échéances et préparation des réponses",
    body: "Organisation des échéances à partir des documents et des dates communiquées. Les règles de calcul sont définies et validées pour le chantier concerné. Les situations incertaines sont signalées comme telles. L'assistant prépare également des brouillons professionnels :",
    items: [
      "Observations sur comptes rendus.",
      "Demandes de clarification.",
      "Signalements documentés.",
      "Réponses aux demandes techniques.",
      "Observations relatives aux prestations potentiellement supplémentaires.",
    ],
    note: "L'utilisateur conserve la validation finale. Aucun courrier n'est envoyé automatiquement.",
  },
  {
    n: "04",
    title: "Pilotage et traçabilité",
    body: "Mise à disposition d'une interface permettant de retrouver les informations essentielles du chantier :",
    items: [
      "Documents traités et références associées.",
      "Points nécessitant une vérification.",
      "Échéances et actions prioritaires.",
      "Brouillons préparés.",
      "Historique des actions et validations.",
    ],
    note: "L'objectif est de centraliser les informations utiles sans remplacer les logiciels existants.",
  },
];

const PHASES = [
  {
    n: "Phase 01",
    weeks: "Semaines 1–2",
    title: "Comprendre",
    body: "Entretien métier, inventaire documentaire, règles de confidentialité et constitution du référentiel du chantier.",
    deliverables: [
      "L01 — Dossier de cadrage fonctionnel et technique.",
      "L02 — Référentiel documentaire du chantier pilote.",
    ],
    milestone: "J01 — Validation du périmètre.",
  },
  {
    n: "Phase 02",
    weeks: "Semaine 3",
    title: "Construire",
    body: "Extraction des informations, rapprochement contractuel et restitution des passages sources.",
    deliverables: ["L03 — Prototype fonctionnel d'analyse documentaire."],
    milestone: "J02 — Démonstration sur des situations historiques.",
  },
  {
    n: "Phase 03",
    weeks: "Semaine 4",
    title: "Outiller",
    body: "Mise en place des échéances vérifiées, des alertes, des brouillons, de la recherche documentaire et du tableau de suivi.",
    deliverables: ["L04 — Interface opérationnelle de vigilance et d'assistance."],
    milestone: "J03 — Validation des prérequis et ouverture des tests.",
  },
  {
    n: "Phase 04",
    weeks: "Semaines 5–6",
    title: "Éprouver et décider",
    body: "Tests sur les documents autorisés, mesure des résultats, analyse des erreurs, corrections et restitution.",
    deliverables: [
      "L05 — Registre de tests et de corrections.",
      "L06 — Rapport final d'expérimentation.",
      "L07 — Proposition de déploiement progressif.",
    ],
    milestone: "J04 — Décision conjointe.",
  },
];

const CRITERES = [
  {
    title: "Fiabilité et traçabilité",
    body: "Les analyses sont comparées aux résultats attendus. Les anomalies manquées, les alertes injustifiées et les écarts importants sont documentés et classés selon leur gravité. Les corrections apportées et les nouveaux tests sont consignés dans un registre. Chaque analyse doit présenter des références vérifiables ou signaler explicitement les informations manquantes.",
  },
  {
    title: "Maîtrise des échéances et des réponses",
    body: "Les calculs d'échéance sont vérifiés sur des situations préalablement validées. Un délai non vérifiable ne doit pas être présenté comme certain. Les brouillons sont évalués selon leur utilité, leur exactitude et les corrections nécessaires avant transmission.",
  },
  {
    title: "Utilité et autonomie opérationnelles",
    body: "Les temps de traitement sont comparés sur des tâches représentatives, avec et sans l'assistant. Le référent doit pouvoir effectuer les principales actions prévues : ajouter un document, consulter une analyse, vérifier une référence, rechercher une fiche technique, examiner une échéance, modifier un brouillon et traiter une alerte. Aucun gain de temps ni résultat financier n'est garanti avant l'expérimentation.",
  },
  {
    title: "Sécurité et conditions de déploiement",
    body: "Les droits d'accès, les conditions de traitement, la conservation et la récupération des données sont vérifiés selon les engagements définis lors du cadrage. Toute anomalie critique identifiée et non résolue empêche le passage à l'échelle. Cette évaluation ne constitue pas une garantie d'exhaustivité ni une certification de fiabilité générale.",
  },
];

const HORS_PERIMETRE = [
  {
    title: "Réunions et messagerie",
    body: "Enregistrement automatique et transcription des réunions, connexion permanente à la messagerie professionnelle et envoi autonome de mails.",
  },
  {
    title: "Études techniques et chiffrage",
    body: "Recherche technique autonome sur Internet, vérification exhaustive de la conformité des produits, analyse exhaustive de plans complexes et chiffrage automatique des travaux.",
  },
  {
    title: "Gestion administrative et financière",
    body: "Comptabilité, paie, automatisation intégrale des documents de sous-traitance, rédaction autonome de conventions tripartites et gestion complète de la trésorerie.",
  },
  {
    title: "Déploiement et infrastructure",
    body: "Remplacement des logiciels existants, déploiement sur l'ensemble des chantiers, installation d'une infrastructure locale dédiée, audit externe ou certification spécifique de sécurité.",
  },
  {
    title: "Prestations juridiques et contentieuses",
    body: "Conseil juridique personnalisé, représentation dans une procédure contentieuse et constitution automatisée de dossiers contentieux complets.",
  },
];

export default function ChantierPilotePage() {
  return (
    <DocShell
      kind="Document de cadrage préliminaire"
      title="Programme chantier pilote"
      subtitle="Un chantier. Un périmètre défini. Des résultats évalués ensemble."
    >
      <DocSection n="01" title="Objet et périmètre">
        <p>
          Intelligence Chantier est un projet d&apos;assistant spécialisé dans
          la gestion documentaire et contractuelle des opérations du bâtiment.
        </p>
        <p>
          Son objectif est de faciliter l&apos;analyse des comptes rendus, la
          comparaison des pièces de marché, le suivi des échéances et la
          préparation des actions.
        </p>
        <p>
          Nous proposons de développer et d&apos;expérimenter une première
          version sur un chantier sélectionné conjointement. Le programme
          repose sur :
        </p>
        <DocList
          columns
          items={[
            "Un chantier et un périmètre contractuel définis.",
            "Un référent opérationnel principal.",
            "Une bibliothèque documentaire limitée.",
            "Des utilisateurs expressément autorisés.",
            "Une période d'expérimentation déterminée.",
          ]}
        />
        <DocNote>
          La présentation immersive associée utilise des simulations et des
          données fictives. Le pilote permettra d&apos;évaluer les
          fonctionnalités envisagées sur des documents représentatifs et
          autorisés.
        </DocNote>
      </DocSection>

      <DocSection n="02" title="Fonctionnalités comprises" className="doc-break">
        <div className="space-y-5">
          {FAMILLES.map((f) => (
            <div key={f.n} className="doc-section space-y-2">
              <div className="flex items-baseline gap-3">
                <Meta className="text-accent">{f.n}</Meta>
                <DocHeading>{f.title}</DocHeading>
              </div>
              <p className="text-base leading-relaxed text-ink-soft">{f.body}</p>
              {f.items ? <DocList columns items={[...f.items]} /> : null}
              <DocNote>{f.note}</DocNote>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection n="03" title="Participation de votre entreprise">
        <p>
          Votre entreprise désigne un référent opérationnel chargé de
          présenter les méthodes de travail, d&apos;identifier les pièces
          applicables et de participer à la validation des résultats. Sa
          participation comprend :
        </p>
        <DocList
          columns
          items={[
            "Un rendez-vous initial de cadrage.",
            "La transmission des documents autorisés et des exemples représentatifs.",
            "La validation des situations de référence et des règles d'échéance.",
            "Un point d'avancement hebdomadaire.",
            "Des tests d'utilisation et une réunion de restitution.",
          ]}
        />
        <p>
          Les disponibilités nécessaires seront définies selon le volume
          documentaire et le périmètre retenu. Les premiers échanges peuvent
          s&apos;appuyer sur des documents anonymisés.
        </p>
        <p className="text-ink">
          Aucun accès global à votre messagerie ou à votre système
          informatique n&apos;est nécessaire pour le périmètre initial.
        </p>
      </DocSection>

      <DocSection
        n="04"
        title="Calendrier, livrables et jalons"
        className="doc-break"
      >
        <p>
          Durée prévisionnelle : six semaines. Le programme commence après
          contractualisation, réception des éléments nécessaires et
          validation des conditions de traitement des données.
        </p>

        <div className="space-y-4">
          {PHASES.map((p) => (
            <div
              key={p.n}
              className="doc-section space-y-1.5 border-t border-line pt-3"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <Meta className="text-accent">{p.n}</Meta>
                  <DocHeading>{p.title}</DocHeading>
                </div>
                <Meta>{p.weeks}</Meta>
              </div>
              <p className="text-base leading-relaxed text-ink-soft">{p.body}</p>
              <div className="space-y-1 pt-0.5">
                {p.deliverables.map((d) => (
                  <Meta key={d} className="text-ink-soft">
                    {d}
                  </Meta>
                ))}
                <Meta className="text-accent">{p.milestone}</Meta>
              </div>
            </div>
          ))}
        </div>

        <DocNote>
          Le calendrier pourra être ajusté en fonction du périmètre
          définitif, des documents disponibles et des contraintes techniques
          identifiées.
        </DocNote>
      </DocSection>

      <DocSection n="05" title="Critères de réussite" className="doc-break">
        <p>
          Le pilote est évalué conjointement à partir de situations
          représentatives et de résultats de référence validés par le
          référent opérationnel.
        </p>
        <div className="space-y-4">
          {CRITERES.map((c) => (
            <div key={c.title} className="doc-section space-y-1.5">
              <DocHeading>{c.title}</DocHeading>
              <p className="text-base leading-relaxed text-ink-soft">{c.body}</p>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection n="06" title="Hors périmètre" className="doc-break">
        <p>Le programme initial ne comprend pas les prestations suivantes.</p>
        <div className="space-y-3">
          {HORS_PERIMETRE.map((h) => (
            <div key={h.title} className="doc-section space-y-1">
              <DocHeading>{h.title}</DocHeading>
              <p className="text-base leading-relaxed text-ink-soft">{h.body}</p>
            </div>
          ))}
        </div>
        <DocNote>
          Certaines de ces fonctionnalités pourront faire l&apos;objet
          d&apos;une étude ou d&apos;une proposition complémentaire, selon vos
          besoins et leur faisabilité.
        </DocNote>
      </DocSection>

      <DocSection n="07" title="Conditions de collaboration et décision finale">
        <p>
          Les modalités d&apos;hébergement, de traitement des données,
          d&apos;accès et de conservation sont définies avant toute
          utilisation réelle.
        </p>
        <p>
          L&apos;assistant constitue un outil d&apos;aide à l&apos;analyse et
          à la décision. Il ne se substitue pas aux vérifications
          professionnelles, techniques ou juridiques nécessaires. Aucun envoi
          ni engagement contractuel ou financier n&apos;est automatisé dans le
          cadre du pilote.
        </p>
        <p>
          À l&apos;issue de l&apos;expérimentation, POWAMEKKA présente un
          bilan comprenant les fonctionnalités réalisées, les résultats
          constatés, les erreurs, les corrections et les limites restantes.
          Votre entreprise pourra alors décider de :
        </p>

        <div className="grid gap-px bg-line sm:grid-cols-3">
          {[
            [
              "Poursuivre",
              "Étendre progressivement le périmètre après validation des résultats et des conditions commerciales.",
            ],
            [
              "Ajuster",
              "Approfondir certaines fonctionnalités ou corriger les difficultés identifiées.",
            ],
            [
              "Arrêter",
              "Ne pas engager de développement complémentaire et organiser la restitution des données selon les conditions convenues.",
            ],
          ].map(([t, b]) => (
            <div key={t} className="space-y-1.5 bg-paper py-3 pr-4 sm:px-4">
              <DocHeading>{t}</DocHeading>
              <p className="text-base leading-relaxed text-ink-soft">{b}</p>
            </div>
          ))}
        </div>

        <p className="text-ink">Aucune extension n&apos;est automatique.</p>
      </DocSection>

      <DocSection n="08" title="Prochaine étape">
        <p>
          Un rendez-vous de cadrage permettra de sélectionner le chantier,
          confirmer les fonctionnalités retenues et définir les conditions de
          collaboration.
        </p>
        <p>
          Les volumes documentaires, les utilisateurs, les disponibilités, les
          conditions techniques, les responsabilités, la maintenance et les
          modalités commerciales seront précisés avant le lancement.
        </p>
        <p className="text-ink">
          Le programme fera l&apos;objet d&apos;une proposition commerciale
          distincte, acceptée par les parties.
        </p>

        <DocStatement>
          Commençons par un chantier. Construisons une solution adaptée à
          votre entreprise.
        </DocStatement>
      </DocSection>
    </DocShell>
  );
}
