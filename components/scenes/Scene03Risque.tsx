import { SceneShell } from "@/components/ui/SceneShell";
import { Reveal } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitLines";
import {
  Disclaimer,
  Kicker,
  Meta,
  Rule,
} from "@/components/ui/primitives";
import { contractDemo } from "@/lib/fixtures";
import type { SceneProps } from "@/types/scene";

/**
 * SCÈNE 03 — LE COÛT DU SILENCE
 *
 * Conséquence. On passe de la surcharge au risque, avec un seul chiffre
 * monumental et un extrait de pièce.
 *
 * Composant serveur : rien ici n'a besoin du client. Les deux primitives
 * de motion sont les seules parties client.
 */
export function Scene03Risque({ meta }: SceneProps) {
  return (
    <SceneShell meta={meta} className="flex items-center py-32">
      <div className="wrap w-full space-y-16">
        <div className="max-w-3xl space-y-7">
          <Kicker>02 / Le risque</Kicker>
          <SplitLines
            as="h2"
            className="font-display text-hero text-balance text-ink"
          >
            Une ligne oubliée. Une marge fragilisée.
          </SplitLines>
        </div>

        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          {/* Le raisonnement */}
          <Reveal className="space-y-8">
            <div className="space-y-4 text-title leading-snug text-ink-soft">
              <p>Un compte rendu reçu mais non analysé.</p>
              <p>Une prestation supplémentaire demandée.</p>
              <p>Une échéance de contestation dépassée.</p>
            </div>

            <Rule tone="accent" className="max-w-20" />

            <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
              Ce qui semblait être un détail administratif peut devenir un coût
              réel.
            </p>

            {/* L'extrait de pièce, traité comme un document et non comme une
                citation décorative. */}
            <figure className="border border-line bg-surface">
              <figcaption className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3">
                <Meta className="text-ink-soft">
                  {contractDemo.report.title}
                </Meta>
                <Meta>{contractDemo.report.reference}</Meta>
              </figcaption>
              <blockquote className="px-4 py-4 font-display text-[1.05rem] leading-relaxed text-ink-soft">
                {contractDemo.report.before}
                <span className="bg-accent/18 underline decoration-accent decoration-1 underline-offset-4">
                  {contractDemo.report.marked}
                </span>
                {contractDemo.report.after}
              </blockquote>
              <div className="border-t border-line px-4 py-3">
                <Meta className="text-accent">
                  Instruction potentiellement hors périmètre
                </Meta>
              </div>
            </figure>
          </Reveal>

          {/* Le chiffre */}
          <Reveal delay={0.12} className="space-y-6">
            <p className="font-display text-colossal leading-none text-ink tabular-nums">
              48 H
            </p>
            <Meta>Exemple de délai contractuel</Meta>
            <Disclaimer>
              Délai illustratif. Les échéances applicables dépendent des pièces
              et des modalités de notification de chaque marché.
            </Disclaimer>
          </Reveal>
        </div>

        <Reveal amount={0.4}>
          <p className="max-w-3xl border-l-2 border-l-accent pl-6 font-display text-display leading-tight text-balance text-ink">
            Le risque n&apos;est pas toujours sur le chantier. Il est parfois
            dans vos documents.
          </p>
        </Reveal>
      </div>
    </SceneShell>
  );
}
