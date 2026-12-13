import { SceneShell } from "@/components/ui/SceneShell";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitLines";
import { ProtectionLayers } from "@/components/art/figures";
import { Disclaimer, Kicker, Meta } from "@/components/ui/primitives";
import type { SceneProps } from "@/types/scene";

const PRINCIPLES = [
  {
    n: "01",
    title: "Confidentialité",
    body: "Une architecture adaptée à vos contraintes : locale, hybride ou cloud sécurisé, après étude.",
  },
  {
    n: "02",
    title: "Traçabilité",
    body: "Des analyses accompagnées de leurs références documentaires et de leur historique.",
  },
  {
    n: "03",
    title: "Validation humaine",
    body: "Aucun engagement contractuel ou financier automatisé sans autorisation.",
  },
  {
    n: "04",
    title: "Maîtrise des accès",
    body: "Des droits d'utilisation définis selon les responsabilités de chaque utilisateur.",
  },
];

/**
 * SCÈNE 13 — VOS DONNÉES. VOS DÉCISIONS.
 *
 * Scène de réassurance. Elle doit être sobre jusqu'à l'austérité : toute
 * emphase graphique sur la sécurité se lit comme de la compensation.
 */
export function Scene13Confiance({ meta }: SceneProps) {
  return (
    <SceneShell meta={meta} className="flex items-center py-32">
      <div className="wrap w-full space-y-14">
        <div className="max-w-3xl space-y-6">
          <Kicker>12 / Maîtrise</Kicker>
          <SplitLines
            as="h2"
            className="font-display text-display text-balance text-ink"
          >
            La technologie vous assiste. Vous gardez le contrôle.
          </SplitLines>
          <p className="text-title leading-snug text-ink-soft">
            Un environnement conçu autour de vos exigences de confidentialité et
            de validation.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-20">
          <Reveal stagger className="grid gap-px bg-line sm:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <RevealItem key={p.n} className="space-y-4 bg-paper p-7">
                <Meta>{p.n}</Meta>
                <h3 className="font-mono text-kicker uppercase tracking-[0.15em] text-accent">
                  {p.title}
                </h3>
                <p className="text-base leading-relaxed text-ink-soft">
                  {p.body}
                </p>
              </RevealItem>
            ))}
          </Reveal>

          <div className="hidden w-full justify-items-center lg:grid">
            <ProtectionLayers className="h-auto w-full max-w-[340px]" />
          </div>
        </div>

        <Reveal amount={0.4} className="space-y-7">
          <p className="max-w-3xl border-l-2 border-l-accent pl-6 font-display text-display leading-tight text-balance text-ink">
            L&apos;objectif n&apos;est pas de remplacer votre expertise.
            C&apos;est de lui donner davantage de moyens.
          </p>
          <Disclaimer className="max-w-2xl">
            Les modalités techniques, la sécurité et la conformité seront
            définies et vérifiées avant toute utilisation réelle.
          </Disclaimer>
        </Reveal>
      </div>
    </SceneShell>
  );
}
