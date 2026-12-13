"use client";

import { useState } from "react";
import { DemoFrame } from "./DemoFrame";
import { AnalysisPanel, DocCard, DraftMail, Mark } from "./parts";
import { Control, Meta, Status } from "@/components/ui/primitives";
import { compareDemo as d } from "@/lib/fixtures";

type Step = "idle" | "compared" | "drafting";

/**
 * DÉMO 03 — COMPARAISON
 *
 * La difficulté de cette démo est de montrer une **absence**. Un
 * surlignage classique ne marche pas : il n'y a rien à surligner dans le
 * document officiel. Le signalement manquant est donc marqué en
 * pointillé côté note interne, et doublé d'un encart explicite dans la
 * pièce officielle — l'œil voit le trou, le texte le nomme.
 */
export function DemoCompare() {
  const [step, setStep] = useState<Step>("idle");
  const [body, setBody] = useState<string>(d.draft.body);

  const compared = step !== "idle";

  const reset = () => {
    setStep("idle");
    setBody(d.draft.body);
  };

  return (
    <DemoFrame
      title="Comparaison des versions"
      hint={d.operation}
      onReset={step === "idle" ? undefined : reset}
      disclaimer="Documents fictifs. L'analyse ne détermine pas à elle seule la responsabilité juridique."
    >
      <div className="space-y-6">
        <div className="grid gap-px bg-line md:grid-cols-2">
          <DocCard
            title={d.internal.title}
            reference={d.internal.reference}
            state={compared ? "focus" : "idle"}
            footer={
              compared ? (
                <Status level="alert">Signalement présent</Status>
              ) : (
                <Meta>Votre note</Meta>
              )
            }
          >
            <p>
              {d.internal.before}
              <Mark active={compared}>{d.internal.marked}</Mark>
              {d.internal.after}
            </p>
          </DocCard>

          <DocCard
            title={d.official.title}
            reference={d.official.reference}
            state={compared ? "focus" : "idle"}
            footer={
              compared ? (
                <Status level="critical">Signalement absent</Status>
              ) : (
                <Meta>Reçu de la maîtrise d&apos;œuvre</Meta>
              )
            }
          >
            <p>
              {d.official.before}
              <Mark active={compared}>{d.official.marked}</Mark>
              {d.official.after}
            </p>

            {compared ? (
              <p className="mt-4 border border-dashed border-accent px-3 py-2 font-mono text-kicker uppercase tracking-[0.12em] text-accent">
                Aucune mention des conditions d&apos;éclairage
              </p>
            ) : null}
          </DocCard>
        </div>

        {!compared ? (
          <div className="flex flex-wrap items-center gap-4">
            <Control onClick={() => setStep("compared")}>
              Comparer les versions
            </Control>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-ink-dim">
              Identifiez les omissions et les divergences entre deux récits
              d&apos;un même événement.
            </p>
          </div>
        ) : null}

        {compared ? (
          <AnalysisPanel
            heading={d.result.heading}
            level="critical"
            summary={d.result.summary}
            checks={[...d.result.checks]}
            references={[...d.result.references]}
          >
            {step === "compared" ? (
              <Control variant="outline" onClick={() => setStep("drafting")}>
                Préparer une observation
              </Control>
            ) : null}
          </AnalysisPanel>
        ) : null}

        {step === "drafting" ? (
          <DraftMail
            recipient={d.draft.recipient}
            subject={d.draft.subject}
            body={body}
            onBodyChange={setBody}
            footer={
              <>
                <Status level="neutral">Brouillon — aucun envoi</Status>
                <p className="text-[0.82rem] leading-relaxed text-ink-dim">
                  Modifiable avant toute transmission.
                </p>
              </>
            }
          />
        ) : null}
      </div>
    </DemoFrame>
  );
}
