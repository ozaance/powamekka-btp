import type { Metadata } from "next";
import {
  DocNote,
  DocSection,
  DocShell,
} from "@/components/documents/DocShell";
import {
  Check,
  CheckList,
  Field,
  SignatureBlock,
} from "@/components/documents/fields";

export const metadata: Metadata = { title: "Fiche d'accord de principe" };

/**
 * DOCUMENT C — FICHE D'ACCORD DE PRINCIPE (mission 05, option A)
 *
 * La mission 04 mélangeait deux fonctions : conclure un rendez-vous
 * commercial, et préparer un cahier des charges opérationnel. C'est ce
 * mélange qui faisait 4 pages sur une cible de 2.
 *
 * Cette version ne répond plus qu'à une question : sommes-nous disposés
 * à poursuivre ? Elle identifie l'entreprise, le chantier pressenti, les
 * besoins prioritaires et la décision — puis renvoie explicitement vers
 * la fiche chantier pilote pour tout ce qui est périmètre, extensions,
 * documents et conditions. Les deux documents se transmettent ensemble.
 *
 * Toujours ni `<form>` ni envoi : rien n'est transmis.
 */

export default function AccordDePrincipePage() {
  return (
    <DocShell
      kind="Fiche d'accord de principe"
      title="Préparation d'un chantier pilote"
      subtitle="Ce document formalise les besoins prioritaires, les interlocuteurs et les prochaines étapes d'une éventuelle collaboration."
    >
      <DocSection n="01" title="Votre entreprise et votre référent">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Raison sociale" />
          <Field label="Représentant habilité" />
          <Field label="Fonction du représentant" />
          <Field label="Adresse électronique" />
          <Field label="Téléphone professionnel" />
          <Field label="Référent opérationnel — nom et prénom" />
          <Field label="Référent opérationnel — fonction" />
          <Field label="Référent opérationnel — adresse électronique" />
        </div>
      </DocSection>

      <DocSection n="02" title="Chantier pressenti">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Référence ou désignation du chantier" />
          <Field label="Nature de l'opération" />
        </div>
        <Field label="Lot ou périmètre envisagé" />
        <CheckList
          items={[
            "Préparation.",
            "En cours d'exécution.",
            "Phase de livraison.",
            "Chantier terminé utilisé comme référence.",
            "À déterminer.",
          ]}
        />
      </DocSection>

      <DocSection n="03" title="Vos besoins prioritaires">
        <CheckList
          items={[
            "Réduire la charge de traitement documentaire.",
            "Faciliter l'analyse des comptes rendus.",
            "Identifier les prestations potentiellement supplémentaires.",
            "Comparer les documents et les instructions.",
            "Améliorer le suivi des échéances.",
            "Faciliter la préparation des réponses.",
            "Renforcer la traçabilité des échanges.",
            "Faciliter la recherche documentaire.",
            "Autre besoin.",
          ]}
        />
        <Field label="Précisions" lines={2} />
      </DocSection>

      <DocSection n="04" title="Programme envisagé">
        <p>
          Le projet envisagé s&apos;appuie sur le document joint :{" "}
          <strong className="text-ink">
            POWAMEKKA — Intelligence Chantier / Programme chantier pilote.
          </strong>
        </p>
        <Field label="Référence ou version du document" />
        <DocNote>
          Ce document présente les fonctionnalités comprises, le calendrier
          prévisionnel, les livrables, la participation attendue, les
          critères de réussite et les exclusions. Les fonctionnalités
          définitives, les éventuelles extensions, la disponibilité des
          documents et les conditions de collaboration seront confirmées
          lors du cadrage.
        </DocNote>
      </DocSection>

      <DocSection n="05" title="Votre décision à ce stade">
        <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
          {[
            "Accord de principe pour organiser le cadrage.",
            "Intérêt confirmé, sous réserve d'une validation interne.",
            "Demande de proposition commerciale détaillée.",
            "Demande d'ajustement du périmètre.",
            "Projet reporté.",
            "Projet non retenu à ce stade.",
          ].map((t) => (
            <Check key={t} label={t} />
          ))}
        </ul>

        {/* « Observations complémentaires » retiré (mission 06).
            « Personnes à associer » fusionné dans « Prochaine action
            convenue » (mission 07) : ce sont les deux derniers champs
            qui font encore doublon de fonction — l'un notait une
            action, l'autre qui doit s'y associer. */}
        <div className="grid gap-3 pt-1 sm:grid-cols-2">
          <Field
            label="Prochaine action convenue et personnes à associer, si nécessaire"
            lines={2}
          />
          <Field label="Date prévisionnelle du prochain rendez-vous" />
        </div>
      </DocSection>

      {/* Saut volontaire (mission 07) : sans lui, le flux naturel coupe
          la mention juridique d'une ligne entre les pages 2 et 3. Avec
          lui, la troisième page est délibérément « signatures + mention
          non contractuelle » — l'ensemble cohérent demandé, plutôt
          qu'un accident de pagination. */}
      <DocSection n="06" title="Confirmation" className="doc-break">
        <div className="max-w-xs">
          <Field label="Date" />
        </div>
        <div className="grid gap-10 pt-1 sm:grid-cols-2">
          <SignatureBlock party="Pour l'entreprise" />
          <SignatureBlock party="Pour POWAMEKKA" />
        </div>
      </DocSection>

      <DocSection n="07" title="Nature du document">
        <p>
          Cette fiche formalise uniquement un accord de principe et les
          orientations d&apos;une éventuelle collaboration — ni devis
          accepté, ni bon de commande, ni contrat de prestation.
        </p>
        <p className="text-ink">
          Elle ne crée aucune obligation d&apos;achat, de développement ou de
          paiement, et ne vaut ni autorisation de traitement des données, ni
          autorisation d&apos;accès aux systèmes informatiques, ni
          commencement de travaux facturables.
        </p>
        <p>
          Toute prestation nécessite un accord contractuel distinct ; les
          signatures confirment uniquement la prise de connaissance des
          orientations et des prochaines étapes indiquées ici.
        </p>
      </DocSection>
    </DocShell>
  );
}
