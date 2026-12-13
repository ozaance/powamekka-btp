import { DemoScene } from "./DemoScene";
import type { SceneProps } from "@/types/scene";

/**
 * SCÈNE 09 — UNE BOÎTE MAIL QUI TRAVAILLE
 */
export function Scene09Messagerie({ meta }: SceneProps) {
  return (
    <DemoScene
      meta={meta}
      kicker="08 / Messagerie"
      title={
        <>
          Moins de messages à traiter.
          <br />
          Plus de décisions à prendre.
        </>
      }
      subtitle="Classez vos échanges par chantier et préparez vos réponses à partir des informations disponibles."
      instruction="Sélectionnez un message pour voir l'analyse et le brouillon proposés."
      demo="demo-mail"
    />
  );
}
