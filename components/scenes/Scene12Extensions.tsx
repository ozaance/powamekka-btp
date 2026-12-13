import { SceneShell } from "@/components/ui/SceneShell";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitLines";
import { Glyph, type ModuleGlyph } from "@/components/art/figures";
import { Kicker, Meta, ScopeTag } from "@/components/ui/primitives";
import type { SceneProps } from "@/types/scene";

const MODULES: Array<{
  n: string;
  glyph: ModuleGlyph;
  title: string;
  body: string;
}> = [
  {
    n: "01",
    glyph: "marge",
    title: "Protection des marges",
    body: "Identifier et chiffrer les prestations supplémentaires à partir de vos prix et de vos ressources.",
  },
  {
    n: "02",
    glyph: "sous-traitance",
    title: "Gestion de la sous-traitance",
    body: "Centraliser les DC4, les documents de validation et les échéances administratives.",
  },
  {
    n: "03",
    glyph: "tresorerie",
    title: "Suivi de trésorerie",
    body: "Distinguer les avances, les paiements directs, les factures et les encaissements attendus.",
  },
  {
    n: "04",
    glyph: "litige",
    title: "Dossiers de litige",
    body: "Rassembler les événements, les échanges et les pièces justificatives dans un historique exploitable.",
  },
];

/**
 * SCÈNE 12 — AU-DELÀ DU SUIVI
 *
 * Grille éditoriale, pas cartes SaaS : les modules sont séparés par des
 * filets d'un pixel obtenus par `gap-px` sur fond de filet, sans cadre
 * ni coin arrondi ni ombre.
 */
export function Scene12Extensions({ meta }: SceneProps) {
  return (
    <SceneShell meta={meta} className="flex items-center py-32">
      <div className="wrap w-full space-y-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Kicker>11 / Potentiel</Kicker>
              {meta.scope ? <ScopeTag scope={meta.scope} /> : null}
            </div>
            <SplitLines
              as="h2"
              className="font-display text-display text-balance text-ink"
            >
              Votre organisation. De nouvelles possibilités.
            </SplitLines>
          </div>
          <p className="text-title leading-snug text-ink-soft">
            Une solution évolutive, pensée autour de vos méthodes de travail.
          </p>
        </div>

        <Reveal stagger className="grid gap-px bg-line sm:grid-cols-2">
          {MODULES.map((m) => (
            <RevealItem key={m.n} className="space-y-5 bg-paper p-7 sm:p-9">
              <div className="flex items-start justify-between gap-6">
                <Meta>{m.n}</Meta>
                <Glyph name={m.glyph} className="h-9 w-9 shrink-0" />
              </div>
              <h3 className="text-title leading-snug text-ink">
                {m.title}
              </h3>
              <p className="text-base leading-relaxed text-ink-soft">
                {m.body}
              </p>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal amount={0.4}>
          <p className="max-w-2xl text-title leading-snug text-ink-soft">
            Chaque module peut être étudié, développé et intégré selon vos
            priorités.
          </p>
        </Reveal>
      </div>
    </SceneShell>
  );
}
