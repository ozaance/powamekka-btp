import { DemoScene } from "./DemoScene";
import type { SceneProps } from "@/types/scene";

/**
 * SCÈNE 06 — AVANT QU'IL NE SOIT TROP TARD
 * Scène sombre : le compteur doit peser, et le charbon lui donne le
 * poids qu'un fond ivoire ne lui donnerait pas.
 */
export function Scene06Echeances({ meta }: SceneProps) {
  return (
    <DemoScene
      meta={meta}
      kicker="05 / Échéances"
      title="Ne laissez plus une échéance vous surprendre."
      subtitle="Identifiez les délais applicables. Anticipez les actions à entreprendre."
      instruction="Avancez dans le temps pour voir évoluer la surveillance."
      demo="demo-deadline"
    />
  );
}
