import { SceneShell } from "@/components/ui/SceneShell";
import { Kicker, Meta } from "@/components/ui/primitives";
import { cockpitDemo } from "@/lib/fixtures";
import type { SceneProps } from "@/types/scene";

export function Scene01Ouverture({ meta }: SceneProps) {
  const d = cockpitDemo;
  return (
    <SceneShell meta={{ ...meta, tone: "ivory", viewports: 1 }} className="apple-hero">
      <div className="wrap relative w-full pt-32 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-4xl space-y-5 text-center">
          <Kicker className="text-ink-dim">Powamekka / Intelligence Chantier</Kicker>
          <h1 className="font-display text-hero text-balance text-ink">
            Moins de risques.<br />Plus de maîtrise.
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-balance text-ink-soft sm:text-title">
            Vos documents, vos échéances et vos décisions de chantier réunis dans un même espace.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a className="apple-button apple-button-solid" href="#contrat">Tester une démonstration <span aria-hidden>→</span></a>
            <a className="apple-button" href="#possibilites">Explorer les fonctionnalités</a>
          </div>
          <Meta>Concept &amp; démonstrations simulées</Meta>
        </div>
        <div className="apple-device mx-auto mt-10 max-w-5xl sm:mt-14">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-ivory sm:px-7">
            <span className="font-mono text-xs">INTELLIGENCE CHANTIER</span>
            <span className="text-xs">APERÇU DU PRODUIT</span>
          </div>
          <div className="apple-screen" data-tone="ivory">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-title">Vos chantiers.</h2>
              <Meta>Données fictives</Meta>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {d.stats.map((s) => <div key={s.label} className="apple-stat">
                <strong className="font-display text-display font-normal">{s.value}</strong>
                <span className="block text-sm text-ink-soft">{s.label}</span>
              </div>)}
            </div>
            <div className="space-y-2">
              {d.sites.slice(0,3).map((s) => <div key={s.id} className="apple-preview-row">
                <div className="min-w-0">
                  <p className="font-medium">{s.name}</p>
                  <p className="text-sm text-ink-soft">{s.alert.label}</p>
                </div>
                <span aria-hidden className="shrink-0 text-ink-dim">›</span>
              </div>)}
            </div>
            <a href="#cockpit" className="apple-button w-fit">Explorer le tableau de bord <span aria-hidden>→</span></a>
          </div>
        </div>
        <p className="mt-5 text-center text-sm text-ink-dim">Maquette illustrative — le pilote reste à construire et à valider.</p>
      </div>
    </SceneShell>
  );
}
