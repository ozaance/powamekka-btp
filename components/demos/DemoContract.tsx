"use client";

import { useState } from "react";
import { DemoFrame } from "./DemoFrame";
import { AnalysisPanel, DocCard, DraftMail, Mark } from "./parts";
import { Control, Meta, Status } from "@/components/ui/primitives";
import { contractDemo as d } from "@/lib/fixtures";

type Step = "idle" | "analysed" | "drafting";

/**
 * DÉMO 01 — VIGILANCE CONTRACTUELLE
 *
 * Priorité absolue du cahier des charges : c'est le moment commercial
 * central. Elle doit être comprise par un dirigeant qui ne connaît rien
 * aux outils d'intelligence artificielle.
 *
 * Trois états seulement — on regarde, on analyse, on prépare. Pas de
 * fausse attente de chargement : l'analyse est une simulation assumée,
 * la mention permanente le dit, et faire semblant de calculer serait à
 * la fois malhonnête et pénible à la troisième lecture.
 */
export function DemoContract() {
  const [step, setStep] = useState<Step>("idle");
  const [body, setBody] = useState<string>(d.draft.body);

  const analysed = step !== "idle";

  const reset = () => {
    setStep("idle");
    setBody(d.draft.body);
  };

  return (
    <DemoFrame
      title="Vigilance contractuelle"
      hint={`${d.operation} · ${d.lot}`}
      onReset={step === "idle" ? undefined : reset}
      disclaimer="Démonstration simulée — données fictives. L'analyse ne détermine pas à elle seule la responsabilité contractuelle."
    >
      <div className="space-y-6">
        {/* Les deux pièces, côte à côte. */}
        <div className="grid gap-px bg-line md:grid-cols-2">
          <DocCard
            title={d.report.title}
            reference={d.report.reference}
            state={analysed ? "focus" : "idle"}
            footer={
              analysed ? (
                <Status level="alert">Instruction examinée</Status>
              ) : (
                <Meta>Reçu ce matin</Meta>
              )
            }
          >
            <p>
              {d.report.before}
              <Mark active={analysed}>{d.report.marked}</Mark>
              {d.report.after}
            </p>
          </DocCard>

          <DocCard
            title={d.contract.title}
            reference={d.contract.reference}
            state={analysed ? "focus" : "idle"}
            footer={
              analysed ? (
                <Status level="neutral">Périmètre de référence</Status>
              ) : (
                <Meta>Pièce du marché</Meta>
              )
            }
          >
            <p>
              {d.contract.before}
              <Mark active={analysed}>{d.contract.marked}</Mark>
              {d.contract.after}
            </p>
          </DocCard>
        </div>

        {!analysed ? (
          <div className="flex flex-wrap items-center gap-4">
            <Control onClick={() => setStep("analysed")}>
              Analyser le compte rendu
            </Control>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-ink-dim">
              Confrontez l&apos;instruction reçue aux pièces du marché.
            </p>
          </div>
        ) : null}

        {analysed ? (
          <AnalysisPanel
            heading={d.result.heading}
            level="critical"
            summary={d.result.summary}
            checks={[...d.result.checks]}
            references={[d.report.reference, d.contract.reference]}
            status={d.result.status}
          >
            {step === "analysed" ? (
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
                  Modifiable. Rien n&apos;est transmis sans votre validation.
                </p>
              </>
            }
          />
        ) : null}
      </div>
    </DemoFrame>
  );
}
