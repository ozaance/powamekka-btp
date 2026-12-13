import { SceneShell } from "@/components/ui/SceneShell";
import { DemoSlot } from "@/components/demos/DemoSlot";
import { Reveal } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitLines";
import { Kicker, ScopeTag } from "@/components/ui/primitives";
import type { DemoId } from "@/lib/demos";
import type { SceneProps } from "@/types/scene";

/**
 * Mise en page commune aux six scènes de démonstration.
 *
 * Toutes suivent le même mouvement : on cadre en texte ce que la
 * démonstration va prouver, puis on laisse la main. Factoriser la mise
 * en page garantit que les six respirent pareil — et que corriger un
 * défaut de rythme les corrige toutes.
 *
 * Composant serveur : la démonstration elle-même est le seul morceau
 * client, et elle est chargée à la demande.
 */
export function DemoScene({
  meta,
  kicker,
  title,
  subtitle,
  instruction,
  demo,
}: SceneProps & {
  kicker: string;
  title: React.ReactNode;
  subtitle: string;
  instruction?: string;
  demo: DemoId;
}) {
  // `items-start` et non `items-center` : une scène de deux écrans
  // centrerait son contenu et s'ouvrirait sur un demi-écran de vide.
  // La hauteur supplémentaire sert de respiration APRÈS la démo.
  return (
    <SceneShell meta={{ ...meta, viewports: 1 }} className="flex items-start py-16 sm:py-24">
      <div className="wrap w-full space-y-8">
        {/* 1.3fr et non 1.1fr : à 1.1 la colonne faisait 581 px, et des
            titres comme « Moins de messages à traiter. » y cassaient en
            laissant un mot seul sur sa ligne. */}
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-12">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Kicker>{kicker}</Kicker>
              {meta.scope ? <ScopeTag scope={meta.scope} /> : null}
            </div>
            <SplitLines
              as="h2"
              className="font-display text-display text-balance text-ink"
            >
              {title}
            </SplitLines>
          </div>

          <div className="space-y-4">
            <p className="text-title leading-snug text-ink-soft">
              {subtitle}
            </p>
            {instruction ? (
              <p className="text-base leading-relaxed text-ink-dim">
                {instruction}
              </p>
            ) : null}
          </div>
        </div>

        <Reveal amount={0.15}>
          <DemoSlot id={demo} />
        </Reveal>
      </div>
    </SceneShell>
  );
}
