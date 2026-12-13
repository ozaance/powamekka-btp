"use client";

import { useState } from "react";
import { DemoFrame } from "./DemoFrame";
import { Meta, Status } from "@/components/ui/primitives";
import { deadlineDemo as d } from "@/lib/fixtures";
import { cn } from "@/lib/utils";

/**
 * DÉMO 02 — ÉCHÉANCES
 *
 * Le prospect avance dans le temps et voit le statut changer. Un
 * `input[type=range]` natif plutôt qu'un curseur maison : il est
 * utilisable au clavier et au doigt sans qu'on ait à réécrire ce que le
 * navigateur fait déjà bien.
 *
 * Contrainte de palette : pas de rouge ni d'orange. L'urgence se lit par
 * le remplissage du statut et par le poids du repère sur la frise.
 */
export function DemoDeadline() {
  const [hour, setHour] = useState<number>(d.startHour);

  const remaining = Math.max(0, d.windowHours - hour);
  const ratio = hour / d.windowHours;

  const state =
    hour >= d.windowHours
      ? { label: "Échéance atteinte", level: "critical" as const }
      : hour >= 42
        ? { label: "Action prioritaire", level: "critical" as const }
        : hour >= 24
          ? { label: "Alerte activée", level: "alert" as const }
          : { label: "À examiner", level: "neutral" as const };

  return (
    <DemoFrame
      title="Surveillance des échéances"
      hint={`${d.document} · ${d.operation}`}
      onReset={hour === d.startHour ? undefined : () => setHour(d.startHour)}
      disclaimer="Scénario fictif — le délai de 48 h est illustratif. Les échéances applicables dépendent des pièces et des modalités de notification de chaque marché."
    >
      <div className="space-y-8">
        {/* Compteur */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Meta>Temps restant</Meta>
            <p className="font-display text-colossal leading-none text-ink tabular-nums">
              {String(remaining).padStart(2, "0")}
              <span className="pl-3 font-mono text-kicker align-top tracking-[0.15em] text-ink-dim">
                H
              </span>
            </p>
          </div>
          <Status level={state.level}>{state.label}</Status>
        </div>

        {/* Frise */}
        {/* Les repères sont centrés sur leur position : sans cette
            gouttière, celui de 0 h et celui de 48 h dépassent du cadre. */}
        <div className="space-y-4 px-1.5">
          <div className="relative h-px w-full bg-line-strong">
            <div
              className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-300 ease-[var(--ease-cine)]"
              style={{ width: `${ratio * 100}%` }}
            />
            {d.steps.map((s) => {
              const reached = hour >= s.at;
              return (
                <span
                  key={s.at}
                  aria-hidden
                  className={cn(
                    "absolute top-1/2 -translate-x-1/2 -translate-y-1/2",
                    "transition-all duration-300 ease-[var(--ease-cine)]",
                    reached
                      ? "h-3 w-3 bg-accent"
                      : "h-1.5 w-1.5 bg-line-strong",
                  )}
                  style={{ left: `${(s.at / d.windowHours) * 100}%` }}
                />
              );
            })}
          </div>

          <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {d.steps.map((s) => {
              const reached = hour >= s.at;
              return (
                <li
                  key={s.at}
                  className={cn(
                    "space-y-1 border-t pt-3 transition-colors duration-300",
                    reached ? "border-t-accent" : "border-t-line",
                  )}
                >
                  <Meta className={reached ? "text-accent" : undefined}>
                    {s.day} · {s.time}
                  </Meta>
                  <p
                    className={cn(
                      "font-display text-[1.05rem] leading-snug",
                      reached ? "text-ink" : "text-ink-dim",
                    )}
                  >
                    {s.label}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Commande */}
        <div className="space-y-3">
          <label
            htmlFor="deadline-time"
            className="block font-mono text-kicker uppercase tracking-[0.12em] text-ink-dim"
          >
            Avancer dans le temps — {hour} h depuis la réception
          </label>
          <input
            id="deadline-time"
            type="range"
            min={0}
            max={d.windowHours}
            step={1}
            value={hour}
            onChange={(e) => setHour(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </div>
      </div>
    </DemoFrame>
  );
}
