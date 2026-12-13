"use client";

import { useState } from "react";
import { DemoFrame } from "./DemoFrame";
import { AnalysisPanel } from "./parts";
import { Control, Meta, Status } from "@/components/ui/primitives";
import { cockpitDemo as d } from "@/lib/fixtures";
import { cn } from "@/lib/utils";

const SECTIONS = [
  "Vue d'ensemble",
  "Chantiers",
  "Documents",
  "Échéances",
  "Messagerie",
] as const;

/**
 * DÉMO 06 — SUPERVISION MULTICHANTIER
 *
 * Le cockpit est le seul écran de la présentation qui ressemble à un
 * logiciel. Il doit donc se tenir très loin du tableau de bord SaaS :
 * pas de cartes arrondies à ombre portée, pas de badges colorés, pas de
 * graphiques décoratifs. Une grille, des filets, des chiffres en
 * Cormorant et une signalétique en DM Mono.
 *
 * La navigation latérale est volontairement non fonctionnelle, sauf
 * « Vue d'ensemble » : afficher des sections vides serait plus
 * trompeur qu'utile. Les autres sont marquées comme telles.
 */
export function DemoCockpit() {
  const [siteId, setSiteId] = useState<string>(d.sites[0].id);
  const [openAlert, setOpenAlert] = useState(false);

  const site = d.sites.find((s) => s.id === siteId) ?? d.sites[0];
  const touched = siteId !== d.sites[0].id || openAlert;

  const reset = () => {
    setSiteId(d.sites[0].id);
    setOpenAlert(false);
  };

  const select = (id: string) => {
    setSiteId(id);
    setOpenAlert(false);
  };

  return (
    <DemoFrame
      title="Supervision multichantier"
      hint="Aperçu du produit envisagé"
      onReset={touched ? reset : undefined}
      disclaimer="Aperçu interactif du produit envisagé — opérations, lots et alertes fictifs."
    >
      <div className="grid gap-px bg-line lg:grid-cols-[auto_minmax(0,1fr)]">
        {/* Navigation latérale */}
        <nav aria-label="Sections du cockpit" className="bg-paper p-5 lg:w-48">
          <Meta className="mb-4">Navigation</Meta>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:block lg:space-y-3">
            {SECTIONS.map((s, i) => (
              <li key={s}>
                <span
                  aria-current={i === 0 ? "true" : undefined}
                  className={cn(
                    "font-mono text-kicker uppercase tracking-[0.12em]",
                    i === 0 ? "text-accent" : "text-ink-dim",
                  )}
                >
                  {s}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 hidden text-[0.78rem] leading-relaxed text-ink-dim lg:block">
            Seule la vue d&apos;ensemble est active dans cette démonstration.
          </p>
        </nav>

        <div className="space-y-7 bg-paper p-5 sm:p-6">
          {/* Chiffres */}
          <dl className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {d.stats.map((s) => (
              <div key={s.label} className="bg-paper py-4 pr-4">
                <dd className="font-display text-display leading-none text-ink tabular-nums">
                  {s.value}
                </dd>
                <Meta as="dt" className="mt-2">
                  {s.label}
                </Meta>
              </div>
            ))}
          </dl>

          {/* Chantiers */}
          <div className="space-y-4">
            <Meta>Chantiers suivis</Meta>
            <ul className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
              {d.sites.map((s) => {
                const current = s.id === siteId;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => select(s.id)}
                      aria-current={current ? "true" : undefined}
                      className={cn(
                        "h-full w-full border-t-2 px-4 py-4 text-left",
                        "transition-colors duration-300 ease-[var(--ease-cine)]",
                        current
                          ? "border-t-accent bg-surface"
                          : "border-t-transparent bg-paper hover:bg-surface/60",
                      )}
                    >
                      <p className="text-base leading-snug text-ink">
                        {s.name}
                      </p>
                      <Meta className="mt-1">
                        {s.phase} · {s.lots} lots
                      </Meta>
                      <div className="mt-3">
                        <Status level={s.alert.level}>{s.alert.label}</Status>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Détail du chantier sélectionné */}
          <div className="space-y-4 border-t border-line pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="font-display text-title text-ink">{site.name}</h3>
              <Meta>{site.alert.deadline}</Meta>
            </div>

            {!openAlert ? (
              <>
                <p className="max-w-2xl text-lg leading-snug text-ink-soft">
                  {site.alert.detail}
                </p>
                {site.alert.checks.length ? (
                  <Control variant="outline" onClick={() => setOpenAlert(true)}>
                    Ouvrir l&apos;alerte
                  </Control>
                ) : (
                  <Status level="neutral">Aucune action requise</Status>
                )}
              </>
            ) : (
              <>
                <AnalysisPanel
                  heading={site.alert.label}
                  level={site.alert.level}
                  summary={site.alert.detail}
                  checks={[...site.alert.checks]}
                  references={[...site.alert.references]}
                  status={site.alert.deadline}
                />
                <Control variant="quiet" onClick={() => setOpenAlert(false)}>
                  Revenir à la vue d&apos;ensemble
                </Control>
              </>
            )}
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
