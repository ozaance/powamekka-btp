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

export const metadata: Metadata = { title: "Synthèse exécutive" };

/**
 * DOCUMENT A — SYNTHÈSE EXÉCUTIVE
 *
 * Destinataire : le dirigeant, qui n'était peut-être pas au rendez-vous.
 * Il doit comprendre en trois minutes le problème, la réponse, le
 * périmètre et la décision attendue de lui.
 *
 * Texte client repris intégralement de la mission 04. Aucun élément du
 * dispositif interne — script, objections, hypothèses de prix — n'a sa
 * place ici.
 */

const PHASES = [
  {
    weeks: "Semaines 1–2",
    title: "Comprendre",
    body: "Étudier vos méthodes de travail, définir le périmètre et constituer le référentiel documentaire.",
    milestone: "Validation du périmètre.",
  },
  {
    weeks: "Semaine 3",
    title: "Construire",
    body: "Développer une première solution d'analyse et la confronter à des situations historiques.",
    milestone: "Démonstration intermédiaire.",
  },
  {
    weeks: "Semaine 4",
    title: "Outiller",
    body: "Mettre en place les échéances, les alertes, les brouillons et le tableau de suivi.",
    milestone: "Validation avant ouverture des tests.",
  },
  {
    weeks: "Semaines 5–6",
    title: "Éprouver et décider",
    body: "Expérimenter la solution, analyser les résultats, corriger les écarts et présenter un bilan.",
    milestone: "Décision conjointe sur la suite du projet.",
  },
];

const PILIERS = [
  {
    title: "Analyser",
    body: "Identifier les instructions, les demandes et les éléments nécessitant une vérification.",
  },
  {
    title: "Comparer",
    body: "Rapprocher les comptes rendus et les pièces de référence afin de repérer les divergences potentielles.",
  },
  {
    title: "Alerter",
    body: "Organiser les échéances et signaler les situations nécessitant une attention particulière.",
  },
  {
    title: "Préparer",
    body: "Faciliter la rédaction des observations, des demandes de clarification et des réponses professionnelles.",
  },
];

export default function SynthesePage() {
  return (
    <DocShell
      kind="Synthèse exécutive"
      title="Vos chantiers avancent. Vos intérêts restent protégés."
      subtitle="Proposition de collaboration — vigilance contractuelle et assistance documentaire."
    >
      <DocSection n="01" title="Un enjeu opérationnel et financier">
        <p>
          Piloter plusieurs chantiers implique de traiter quotidiennement des
          comptes rendus, des pièces contractuelles, des demandes techniques et
          des échanges avec de nombreux intervenants.
        </p>
        <p>
          Ces informations sont indispensables au bon déroulement des
          opérations. Pourtant, leur volume peut rendre difficile
          l&apos;identification rapide des éléments nécessitant une action.
        </p>
        <p>
          Une prestation supplémentaire non identifiée, une divergence
          documentaire ou une échéance insuffisamment suivie peut avoir des
          conséquences sur l&apos;organisation, les délais et la rentabilité
          d&apos;un chantier.
        </p>
        <p className="text-ink">
          POWAMEKKA propose de construire un assistant spécialisé dans ces
          problématiques.
        </p>
      </DocSection>

      <DocSection n="02" title="Une solution adaptée à votre métier">
        <p>
          Intelligence Chantier a pour objectif de transformer vos informations
          documentaires en actions utiles.
        </p>

        <div className="grid gap-px bg-line sm:grid-cols-2">
          {PILIERS.map((p) => (
            <div key={p.title} className="space-y-1.5 bg-paper py-3 pr-4 sm:px-4">
              <DocHeading>{p.title}</DocHeading>
              <p className="text-base leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>

        <p>
          L&apos;assistant accompagne vos collaborateurs. Il ne se substitue ni
          à leur expertise métier ni à leurs décisions contractuelles.
        </p>
      </DocSection>

      <DocSection n="03" title="Commencer par un chantier pilote">
        <p>
          Nous proposons une première collaboration limitée à un chantier
          sélectionné conjointement. Le périmètre comprend :
        </p>

        <DocList
          columns
          items={[
            "La constitution d'un référentiel documentaire.",
            "L'analyse des comptes rendus.",
            "La comparaison des documents disponibles.",
            "La détection d'écarts contractuels potentiels.",
            "Le suivi des échéances vérifiées.",
            "La préparation de brouillons de réponse.",
            "La recherche dans une bibliothèque documentaire approuvée.",
            "Un tableau de suivi des actions et des validations.",
          ]}
        />

        <DocNote>
          La présentation immersive associée illustre ces fonctionnalités à
          travers des simulations utilisant exclusivement des données fictives.
          Le pilote permettra d&apos;en expérimenter le fonctionnement sur vos
          documents autorisés.
        </DocNote>
      </DocSection>

      <DocSection n="04" title="Six semaines pour construire et évaluer">
        <ol className="grid gap-px bg-line sm:grid-cols-2">
          {PHASES.map((p) => (
            <li key={p.title} className="space-y-1.5 bg-paper py-3 sm:px-4">
              <div className="flex items-baseline justify-between gap-3">
                <DocHeading>{p.title}</DocHeading>
                <Meta>{p.weeks}</Meta>
              </div>
              <p className="text-base leading-relaxed text-ink-soft">{p.body}</p>
              <Meta className="text-accent">{p.milestone}</Meta>
            </li>
          ))}
        </ol>

        <DocNote>
          Ce calendrier est prévisionnel. Il dépend notamment du périmètre
          retenu, des documents disponibles et de la validation des conditions
          techniques et de confidentialité.
        </DocNote>
      </DocSection>

      <DocSection n="05" title="Une solution qui évolue avec vos besoins">
        <p>
          Des fonctionnalités complémentaires pourront être étudiées après le
          premier pilote :
        </p>

        <DocList
          columns
          items={[
            "Assistant de réunion et transcription.",
            "Connexion à votre messagerie professionnelle.",
            "Chiffrage des prestations supplémentaires.",
            "Gestion documentaire de la sous-traitance.",
            "Suivi de trésorerie.",
            "Constitution de dossiers de litige.",
          ]}
        />

        <p className="text-ink">
          Ces extensions ne sont pas comprises dans le périmètre initial.
        </p>
      </DocSection>

      <DocSection n="06" title="Votre prochaine décision">
        <p>
          Nous vous proposons de convenir d&apos;un rendez-vous de cadrage afin
          de :
        </p>

        <ol className="grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
          {[
            "Sélectionner un chantier représentatif.",
            "Identifier un référent opérationnel.",
            "Définir les documents nécessaires.",
            "Valider les priorités et les conditions du pilote.",
          ].map((t, i) => (
            <li key={t} className="flex gap-3">
              <Meta className="mt-1 shrink-0">{String(i + 1).padStart(2, "0")}</Meta>
              <span className="flex-1">{t}</span>
            </li>
          ))}
        </ol>

        <p>
          Une proposition commerciale détaillée sera ensuite établie avant tout
          engagement.
        </p>

        <DocStatement>
          Commençons par un chantier. Construisons une solution adaptée à votre
          entreprise.
        </DocStatement>
      </DocSection>
    </DocShell>
  );
}
