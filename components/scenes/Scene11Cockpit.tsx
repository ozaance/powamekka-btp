import { DemoScene } from "./DemoScene";
import type { SceneProps } from "@/types/scene";

/**
 * SCÈNE 11 — TOUS VOS CHANTIERS
 * Seul écran de la présentation qui ressemble à un logiciel. Il doit
 * donc se tenir très loin du tableau de bord SaaS — voir DemoCockpit.
 */
export function Scene11Cockpit({ meta }: SceneProps) {
  return (
    <DemoScene
      meta={meta}
      kicker="10 / Supervision"
      title={
        <>
          Une seule vision.
          <br />
          Tous vos chantiers.
        </>
      }
      subtitle="Identifiez les décisions prioritaires sans parcourir chaque dossier."
      instruction="Sélectionnez un chantier, puis ouvrez son alerte."
      demo="demo-cockpit"
    />
  );
}
