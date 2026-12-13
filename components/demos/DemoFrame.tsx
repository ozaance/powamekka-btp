"use client";

import { useState } from "react";
import { Control, Disclaimer, Kicker } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

/**
 * Cadre commun à toutes les démonstrations interactives.
 *
 * Il règle une fois pour toutes trois contraintes du cahier des charges :
 *
 * 1. La mention « données fictives » est permanente, jamais au survol.
 * 2. Chaque démonstration doit pouvoir être réinitialisée.
 * 3. Lenis capte la molette au niveau de la fenêtre. Une démo avec sa
 *    propre zone scrollable porte `data-lenis-prevent`, sinon le geste
 *    fait défiler la présentation au lieu du contenu de la démo.
 */
export function DemoFrame({
  title,
  hint,
  children,
  className,
  scrollable = false,
  captureScroll = false,
  disclaimer,
  onReset,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
  scrollable?: boolean;
  captureScroll?: boolean;
  disclaimer?: React.ReactNode;
  onReset?: () => void;
}) {
  const [active, setActive] = useState(false);

  const hold = () => {
    if (captureScroll) window.__lenis?.stop();
    setActive(true);
  };
  const release = () => {
    if (captureScroll) window.__lenis?.start();
    setActive(false);
  };

  return (
    <figure
      className={cn(
        "relative m-0 w-full min-w-0 rounded-[24px] border border-line bg-surface shadow-sm",
        "transition-colors duration-300 ease-[var(--ease-cine)]",
        active && "border-line-strong",
        className,
      )}
      onPointerEnter={hold}
      onPointerLeave={release}
      onFocusCapture={hold}
      onBlurCapture={release}
      {...(scrollable ? { "data-lenis-prevent": true } : {})}
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <Kicker>{title}</Kicker>
        <div className="flex items-center gap-4">
          {hint ? (
            <span className="font-mono text-kicker uppercase tracking-[0.12em] text-ink-dim">
              {hint}
            </span>
          ) : null}
          {onReset ? (
            <Control
              variant="quiet"
              onClick={onReset}
              className="px-3 py-1.5"
              aria-label={`Réinitialiser la démonstration ${title}`}
            >
              Réinitialiser
            </Control>
          ) : null}
        </div>
      </figcaption>

      <div className="p-3 sm:p-7">{children}</div>

      {disclaimer ? (
        <div className="px-5 pb-5 sm:px-7 sm:pb-6">
          <Disclaimer>{disclaimer}</Disclaimer>
        </div>
      ) : null}
    </figure>
  );
}

/**
 * Emplacement réservé pour une démonstration pas encore spécifiée.
 * Sert de marqueur visible dans le récit tant que le cahier des charges
 * n'a pas défini la démo de la scène.
 */
export function DemoPlaceholder({
  label,
  note,
}: {
  label: string;
  note?: string;
}) {
  return (
    <DemoFrame title={label} hint="à spécifier">
      <div className="flex min-h-40 flex-col items-center justify-center gap-3 border border-dashed border-line-strong p-8 text-center">
        <span className="font-mono text-kicker uppercase text-ink-dim">
          emplacement de démonstration
        </span>
        {note ? (
          <p className="max-w-sm text-base leading-snug text-ink-soft">
            {note}
          </p>
        ) : null}
      </div>
    </DemoFrame>
  );
}
