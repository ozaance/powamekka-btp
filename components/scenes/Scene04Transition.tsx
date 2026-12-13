import { SceneShell } from "@/components/ui/SceneShell";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitLines";
import { Kicker } from "@/components/ui/primitives";
import type { SceneProps } from "@/types/scene";

const VERBS = ["Analyser", "Comparer", "Alerter", "Préparer"];

/**
 * SCÈNE 04 — UNE AUTRE MANIÈRE DE TRAVAILLER
 *
 * Respiration, et bascule de l'acte I à l'acte II. Typographie seule :
 * c'est le moment où l'on ne montre rien, pour que les démonstrations
 * qui suivent frappent plus fort.
 */
export function Scene04Transition({ meta }: SceneProps) {
  return (
    <SceneShell meta={meta} className="flex items-center py-32">
      <div className="wrap w-full">
        <div className="mx-auto max-w-4xl space-y-12 text-center">
          <Kicker className="mx-auto w-fit">03 / La méthode</Kicker>

          <SplitLines
            as="h2"
            className="font-display text-hero text-balance text-ink"
          >
            Et si vos documents travaillaient pour vous ?
          </SplitLines>

          {/* Les quatre verbes, posés sur un filet continu. */}
          <Reveal stagger={0.1} className="relative pt-6">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px bg-line-strong"
            />
            <ul className="grid grid-cols-2 gap-y-8 sm:grid-cols-4">
              {VERBS.map((v) => (
                <RevealItem key={v} as="li" className="relative">
                  <span
                    aria-hidden
                    className="absolute -top-6 left-1/2 h-6 w-px bg-accent"
                  />
                  <span className="text-title text-ink">
                    {v}
                  </span>
                </RevealItem>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mx-auto max-w-xl text-title leading-snug text-ink-soft">
              Un assistant qui transforme vos informations en décisions à
              prendre.
            </p>
          </Reveal>
        </div>
      </div>
    </SceneShell>
  );
}
