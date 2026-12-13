import { DemoScene } from "./DemoScene";
import type { SceneProps } from "@/types/scene";

/**
 * SCÈNE 05 — LE CONTRAT SOUS CONTRÔLE
 * Cœur commercial de la présentation. Priorité absolue du cahier des
 * charges : compréhensible par un dirigeant qui ne connaît pas l'IA.
 */
export function Scene05Contrat({ meta }: SceneProps) {
  return (
    <DemoScene
      meta={meta}
      kicker="04 / Vigilance contractuelle"
      title={
        <>
          Ce qui est demandé.
          <br />
          Ce qui est réellement prévu.
        </>
      }
      subtitle="Confrontez les nouvelles instructions aux pièces de votre marché."
      instruction="Lancez l'analyse pour examiner une prestation potentiellement supplémentaire."
      demo="demo-contract"
    />
  );
}
