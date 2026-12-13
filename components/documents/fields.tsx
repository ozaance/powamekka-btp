"use client";

import { useId } from "react";
import { Meta } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

/* ============================================================
   Champs de la fiche d'accord de principe.

   Ce sont de vrais champs de formulaire, et non des lignes de points :
   la fiche doit pouvoir être remplie à l'écran pendant le rendez-vous
   puis imprimée avec ce qui a été saisi, ou imprimée vierge et remplie
   à la main. Les deux usages sont demandés.

   Aucune donnée n'est transmise nulle part : il n'y a pas de `<form>`,
   pas d'action, pas de requête. Le document s'imprime, il ne s'envoie
   pas — le cahier des charges interdit un formulaire qui ferait croire
   à une transmission.
   ============================================================ */

/** Ligne à compléter. */
export function Field({
  label,
  lines = 1,
}: {
  label: string;
  lines?: number;
}) {
  const id = useId();
  return (
    <div className="space-y-1">
      <label htmlFor={id}>
        <Meta>{label}</Meta>
      </label>
      {lines > 1 ? (
        <textarea
          id={id}
          rows={lines}
          className={cn(
            "w-full resize-none border-b border-line-strong bg-transparent",
            "pb-1 text-base leading-7 text-ink",
            "focus:border-b-accent focus:outline-none",
            "print:border-b-charcoal",
          )}
        />
      ) : (
        <input
          id={id}
          type="text"
          className={cn(
            "w-full border-b border-line-strong bg-transparent",
            "pb-1 text-base text-ink",
            "focus:border-b-accent focus:outline-none",
            "print:border-b-charcoal",
          )}
        />
      )}
    </div>
  );
}

/** Case à cocher. Cochée à l'écran, elle s'imprime cochée. */
export function Check({ label }: { label: string }) {
  const id = useId();
  return (
    <li className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        className={cn(
          "mt-[0.28em] h-3 w-3 shrink-0 appearance-none border border-line-strong",
          "checked:border-accent checked:bg-accent",
          "focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent",
          "print:border-charcoal print:[print-color-adjust:exact]",
        )}
      />
      <label htmlFor={id} className="flex-1 text-base leading-relaxed text-ink-soft">
        {label}
      </label>
    </li>
  );
}

/**
 * Groupe de cases, sur deux colonnes.
 *
 * Deux et non trois : la largeur utile d'une A4 est de 180 mm, et des
 * intitulés comme « Identifier les prestations potentiellement
 * supplémentaires » passeraient sur trois lignes en colonne de 60 mm —
 * on perdrait en hauteur ce qu'on aurait gagné en largeur.
 *
 * Le seul point de rupture est `sm`, pour repasser en colonne unique sur
 * téléphone. Au-delà, pas de point de rupture : ils suivent la largeur
 * du VIEWPORT, pas celle du document, et donneraient un rendu différent
 * à l'écran et à l'impression.
 */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
      {items.map((t) => (
        <Check key={t} label={t} />
      ))}
    </ul>
  );
}

/** Bloc de signature. */
export function SignatureBlock({ party }: { party: string }) {
  return (
    <div className="space-y-3">
      <Meta className="text-accent">{party}</Meta>
      <Field label="Nom et fonction" />
      <div className="space-y-1.5">
        <Meta>Signature</Meta>
        <div className="h-11 border-b border-line-strong print:border-b-charcoal" />
      </div>
    </div>
  );
}
