"use client";

import { useState } from "react";
import { DemoFrame } from "./DemoFrame";
import { DocCard, DraftMail } from "./parts";
import { Control, Meta, Status } from "@/components/ui/primitives";
import { documentDemo as d } from "@/lib/fixtures";
import { cn } from "@/lib/utils";

type Step = "idle" | "searched" | "preview" | "drafting";

/**
 * DÉMO 05 — DOCUMENTATION
 *
 * La recherche est simulée sur une bibliothèque fixe : le cahier des
 * charges interdit de laisser croire qu'on analyse un document importé
 * par le visiteur. Le champ de recherche est donc pré-rempli et en
 * lecture seule, et la mention le rappelle.
 */
export function DemoDocument() {
  const [step, setStep] = useState<Step>("idle");
  const [body, setBody] = useState<string>(d.draft.body);

  const result = d.library.find((doc) => doc.match)!;
  const searched = step !== "idle";

  const reset = () => {
    setStep("idle");
    setBody(d.draft.body);
  };

  return (
    <DemoFrame
      title="Recherche documentaire"
      hint="Bibliothèque approuvée"
      onReset={step === "idle" ? undefined : reset}
      disclaimer="Référence produit fictive. Bibliothèque de démonstration — vérification requise avant toute transmission."
    >
      <div className="space-y-6">
        {/* Demande reçue */}
        <div className="border-l-2 border-l-accent pl-5">
          <Meta>Demande reçue</Meta>
          <p className="mt-2 text-lg leading-snug text-ink">« {d.request} »</p>
        </div>

        {/* Recherche.
            Sur téléphone, le champ prend toute la ligne : partagée avec le
            bouton, il ne restait que trente pixels pour le terme cherché. */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex w-full min-w-0 basis-full flex-wrap items-center gap-x-3 gap-y-1 border border-line bg-paper px-4 py-3 sm:w-auto sm:flex-1 sm:basis-auto">
            <Meta className="shrink-0">Recherche</Meta>
            <input
              type="text"
              readOnly
              value={d.query}
              aria-label="Terme de recherche (démonstration, non modifiable)"
              className="min-w-[12ch] flex-1 bg-transparent text-base text-ink focus:outline-none"
            />
          </div>
          {!searched ? (
            <Control onClick={() => setStep("searched")}>
              Rechercher le document
            </Control>
          ) : null}
        </div>

        {/* Bibliothèque */}
        <ul className="grid gap-px bg-line sm:grid-cols-2">
          {d.library.map((doc) => {
            const hit = searched && doc.match;
            const faded = searched && !doc.match;
            return (
              <li
                key={doc.id}
                className={cn(
                  "bg-paper p-4",
                  "transition-opacity duration-500 ease-[var(--ease-cine)]",
                  faded && "opacity-40",
                )}
              >
                <Meta>{doc.kind}</Meta>
                <p className="mt-1.5 text-base leading-snug text-ink">
                  {doc.title}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Meta>{doc.version}</Meta>
                  {hit ? (
                    <Status level="alert">{doc.status}</Status>
                  ) : (
                    <Meta>{doc.status}</Meta>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        {searched ? (
          <div className="flex flex-wrap items-center gap-4">
            {step === "searched" ? (
              <Control variant="outline" onClick={() => setStep("preview")}>
                Ouvrir la prévisualisation
              </Control>
            ) : null}
            {step === "preview" ? (
              <Control variant="outline" onClick={() => setStep("drafting")}>
                Préparer la transmission
              </Control>
            ) : null}
          </div>
        ) : null}

        {step === "preview" || step === "drafting" ? (
          <DocCard
            title={result.title}
            reference={`${result.kind.toUpperCase()} · ${result.version.toUpperCase()}`}
            state="focus"
            footer={<Status level="alert">{result.status}</Status>}
          >
            <p>{result.excerpt}</p>
          </DocCard>
        ) : null}

        {step === "drafting" ? (
          <DraftMail
            recipient={d.draft.recipient}
            subject={d.draft.subject}
            body={body}
            onBodyChange={setBody}
            footer={
              <>
                <Status level="neutral">
                  Pièce jointe proposée — {d.draft.attachment}
                </Status>
                <p className="text-[0.82rem] leading-relaxed text-ink-dim">
                  Vérifiez l&apos;indice en vigueur avant transmission.
                </p>
              </>
            }
          />
        ) : null}
      </div>
    </DemoFrame>
  );
}
