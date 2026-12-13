import { DemoScene } from "./DemoScene";
import type { SceneProps } from "@/types/scene";

/**
 * SCÈNE 10 — LE BON DOCUMENT
 */
export function Scene10Technique({ meta }: SceneProps) {
  return (
    <DemoScene
      meta={meta}
      kicker="09 / Documentation"
      title={
        <>
          Le bon document.
          <br />
          Au bon moment.
        </>
      }
      subtitle="Retrouvez une fiche technique et préparez sa transmission sans multiplier les recherches."
      instruction="La recherche porte sur une bibliothèque approuvée, pas sur un document importé."
      demo="demo-document"
    />
  );
}
