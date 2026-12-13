"use client";

import { useId } from "react";
import { Kicker, Meta, Rule, Status } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

/* ============================================================
   Briques partagées par les six démonstrations.
   Toutes les données qui y passent sont fictives — voir
   lib/fixtures.ts. Aucune n'appelle de service externe.
   ============================================================ */

/**
 * Document de chantier.
 *
 * Il doit se lire comme une pièce réelle et non comme une carte
 * d'interface : filet fin, en-tête en DM Mono, corps en Cormorant,
 * référence en pied. C'est ce qui ancre la démonstration dans le métier.
 */
export function DocCard({
  title,
  reference,
  children,
  state = "idle",
  className,
  footer,
}: {
  title: string;
  reference?: string;
  children: React.ReactNode;
  /** `focus` met la pièce en avant pendant une comparaison. */
  state?: "idle" | "focus" | "dim";
  className?: string;
  footer?: React.ReactNode;
}) {
  return (
    <article
      className={cn(
        "flex h-full flex-col border bg-paper",
        "transition-all duration-500 ease-[var(--ease-cine)]",
        state === "idle" && "border-line",
        state === "focus" && "border-accent",
        state === "dim" && "border-line opacity-55",
        className,
      )}
    >
      <header className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3">
        <Meta className="text-ink-soft">{title}</Meta>
        {reference ? <Meta>{reference}</Meta> : null}
      </header>

      <div className="flex-1 px-4 py-4 font-display text-[1.05rem] leading-relaxed text-ink-soft">
        {children}
      </div>

      {footer ? (
        <footer className="border-t border-line px-4 py-3">{footer}</footer>
      ) : null}
    </article>
  );
}

/**
 * Passage surligné dans un document.
 *
 * Sans rouge ni vert disponibles, l'emphase se fait par un fond d'accent
 * très dilué et un filet sous le texte — lisible en clair comme en
 * sombre, et toujours doublé d'un libellé explicite à côté.
 */
export function Mark({
  children,
  active = false,
  tone = "accent",
}: {
  children: React.ReactNode;
  active?: boolean;
  /** `missing` signale une absence : filet pointillé, pas de fond. */
  tone?: "accent" | "missing";
}) {
  return (
    <mark
      data-active={active}
      className={cn(
        "bg-transparent px-0.5 text-inherit",
        "transition-all duration-500 ease-[var(--ease-cine)]",
        active && tone === "accent" && "bg-accent/18 decoration-accent",
        active &&
          tone === "accent" &&
          "underline decoration-1 underline-offset-4",
        active &&
          tone === "missing" &&
          "underline decoration-dashed decoration-1 decoration-accent underline-offset-4",
      )}
    >
      {children}
    </mark>
  );
}

/** Panneau de résultat d'analyse. */
export function AnalysisPanel({
  heading,
  level = "alert",
  summary,
  checks,
  references,
  status,
  children,
}: {
  heading: string;
  level?: "neutral" | "alert" | "critical";
  summary: string;
  checks?: string[];
  references?: string[];
  status?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="border border-line-strong bg-paper">
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-4">
        <Status level={level}>{heading}</Status>
        {status ? <Status level="neutral">{status}</Status> : null}
      </div>

      <div className="space-y-5 px-5 py-5">
        <p className="text-lg leading-snug text-ink">{summary}</p>

        {checks?.length ? (
          <div className="space-y-3">
            <Meta>Vérifications recommandées</Meta>
            <ul className="space-y-2">
              {checks.map((c) => (
                <li
                  key={c}
                  className="flex gap-3 font-display text-[1.05rem] leading-snug text-ink-soft"
                >
                  <span
                    aria-hidden
                    className="mt-2.5 h-px w-4 shrink-0 bg-accent"
                  />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {references?.length ? (
          <div className="space-y-2">
            <Meta>Pièces à consulter</Meta>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {references.map((r) => (
                <li key={r}>
                  <Meta className="text-ink-soft">{r}</Meta>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {children}
      </div>
    </div>
  );
}

/**
 * Brouillon de courrier, éditable.
 *
 * Éditable volontairement : la thèse du produit est que l'humain garde
 * la main. Un brouillon figé donnerait l'impression inverse.
 */
export function DraftMail({
  subject,
  body,
  onBodyChange,
  recipientLabel = "Destinataire",
  recipient,
  footer,
}: {
  subject: string;
  body: string;
  onBodyChange: (v: string) => void;
  recipientLabel?: string;
  recipient: string;
  footer?: React.ReactNode;
}) {
  // Plusieurs brouillons coexistent sur la page : un identifiant fixe
  // produirait des `id` dupliqués et un `label` pointant vers le mauvais
  // champ.
  const id = useId();

  return (
    <div className="border border-line bg-paper">
      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-b border-line px-5 py-4">
        <Meta as="dt">{recipientLabel}</Meta>
        <Meta as="dd" className="text-ink-soft">
          {recipient}
        </Meta>
        <Meta as="dt">Objet</Meta>
        <Meta as="dd" className="text-ink-soft">
          {subject}
        </Meta>
      </dl>

      <div className="px-5 py-4">
        <label className="sr-only" htmlFor={id}>
          Corps du brouillon, modifiable
        </label>
        <textarea
          id={id}
          value={body}
          onChange={(e) => onBodyChange(e.target.value)}
          rows={9}
          data-lenis-prevent
          className={cn(
            "w-full resize-y bg-transparent",
            "font-display text-[1.05rem] leading-relaxed text-ink",
            "border border-transparent p-0 focus:border-line focus:p-3",
            "focus:outline-none",
            "transition-all duration-300 ease-[var(--ease-cine)]",
          )}
        />
      </div>

      {footer ? (
        <div className="flex flex-wrap items-center gap-3 border-t border-line px-5 py-4">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/** Intitulé de section à l'intérieur d'une démonstration. */
export function DemoSection({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("space-y-4", className)}>
      <Kicker>{label}</Kicker>
      <Rule />
      {children}
    </section>
  );
}
