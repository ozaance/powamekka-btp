"use client";

import { useState } from "react";
import { DemoFrame } from "./DemoFrame";
import { DraftMail } from "./parts";
import { Control, Meta, Rule, Status } from "@/components/ui/primitives";
import { mailDemo as d } from "@/lib/fixtures";
import { cn } from "@/lib/utils";

/**
 * DÉMO 04 — MESSAGERIE
 *
 * Deux panneaux : les messages reçus, et l'analyse du message
 * sélectionné. La validation reste locale — le cahier des charges
 * interdit toute connexion à une messagerie réelle, et l'écran le dit
 * explicitement après validation.
 *
 * La liste est une vraie liste de boutons : la navigation au clavier
 * doit fonctionner sans qu'on réimplémente le focus.
 */
export function DemoMail() {
  const [selectedId, setSelectedId] = useState<string>(d.messages[0].id);
  const [bodies, setBodies] = useState<Record<string, string>>(() =>
    Object.fromEntries(d.messages.map((m) => [m.id, m.draft.body])),
  );
  const [validated, setValidated] = useState<Record<string, boolean>>({});

  const selected = d.messages.find((m) => m.id === selectedId) ?? d.messages[0];
  const touched =
    selectedId !== d.messages[0].id || Object.keys(validated).length > 0;

  const reset = () => {
    setSelectedId(d.messages[0].id);
    setBodies(Object.fromEntries(d.messages.map((m) => [m.id, m.draft.body])));
    setValidated({});
  };

  return (
    <DemoFrame
      title="Messagerie assistée"
      hint="3 messages · 3 chantiers"
      onReset={touched ? reset : undefined}
      disclaimer="Aucune messagerie réelle connectée. Messages et chantiers fictifs."
    >
      <div className="grid gap-px bg-line lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
        {/* Messages reçus */}
        <div className="bg-paper p-5">
          <Meta className="mb-4">Messages reçus</Meta>
          <ul className="space-y-px">
            {d.messages.map((m) => {
              const current = m.id === selectedId;
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(m.id)}
                    aria-current={current ? "true" : undefined}
                    className={cn(
                      "w-full border-l-2 px-4 py-4 text-left",
                      "transition-colors duration-300 ease-[var(--ease-cine)]",
                      current
                        ? "border-l-accent bg-surface"
                        : "border-l-transparent hover:bg-surface/60",
                    )}
                  >
                    <Meta>{m.operation}</Meta>
                    <p className="mt-1.5 text-base leading-snug text-ink">
                      {m.subject}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <Status level={m.level}>{m.status}</Status>
                      <Meta>{m.received}</Meta>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Analyse et brouillon */}
        <div className="space-y-6 bg-paper p-5 sm:p-6">
          <div className="space-y-3">
            <Meta>Analyse — {selected.operation}</Meta>
            <Rule />
            <p className="text-lg leading-snug text-ink">{selected.request}</p>
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3">
            <Meta as="dt">Priorité</Meta>
            <Meta as="dd" className="text-ink-soft">
              {selected.priority}
            </Meta>
            <Meta as="dt">Documents</Meta>
            <dd className="flex flex-wrap gap-x-4 gap-y-1">
              {selected.documents.map((doc) => (
                <Meta key={doc} className="text-ink-soft">
                  {doc}
                </Meta>
              ))}
            </dd>
          </dl>

          <DraftMail
            recipient={selected.draft.recipient}
            subject={selected.draft.subject}
            body={bodies[selected.id]}
            onBodyChange={(v) =>
              setBodies((prev) => ({ ...prev, [selected.id]: v }))
            }
            footer={
              validated[selected.id] ? (
                <Status level="neutral">
                  Brouillon validé — aucun message envoyé
                </Status>
              ) : (
                <>
                  <Control
                    variant="outline"
                    onClick={() =>
                      setValidated((prev) => ({ ...prev, [selected.id]: true }))
                    }
                  >
                    Valider le brouillon
                  </Control>
                  <p className="text-[0.82rem] leading-relaxed text-ink-dim">
                    La validation reste locale à cette démonstration.
                  </p>
                </>
              )
            }
          />
        </div>
      </div>
    </DemoFrame>
  );
}
