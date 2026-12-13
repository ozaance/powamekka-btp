import { DemoScene } from "./DemoScene";
import type { SceneProps } from "@/types/scene";

/**
 * SCÈNE 07 — LES FAITS FACE AUX ÉCRITS
 * Montrer une absence est plus difficile que montrer une différence :
 * la démonstration double donc le signal visuel d'un libellé explicite.
 */
export function Scene07Contradictions({ meta }: SceneProps) {
  return (
    <DemoScene
      meta={meta}
      kicker="06 / Comparaison"
      title={
        <>
          Deux comptes rendus.
          <br />
          Une différence qui compte.
        </>
      }
      subtitle="Identifiez les omissions, les divergences et les éléments nécessitant une réponse."
      instruction="Comparez les versions pour faire apparaître ce qui n'a pas été repris."
      demo="demo-compare"
    />
  );
}
