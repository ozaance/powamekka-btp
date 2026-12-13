import { ACTS, activeScenes, sceneTones } from "@/lib/scenes";
import { FeatureExplorer } from "@/components/ui/FeatureExplorer";
import { ActBar } from "@/components/ui/ActBar";

/**
 * Orchestrateur du récit.
 *
 * Cette page ne connaît aucune scène : elle déroule le registre. Tout le
 * storytelling se pilote depuis lib/scenes.ts.
 */
export default function Page() {
  return (
    <>
      <ActBar acts={ACTS} scenes={sceneTones} />

      <main>
        {activeScenes.map((scene) => {
          const Scene = scene.component;
          return <div key={scene.id} className="contents"><Scene meta={scene} />{scene.id === "ouverture" ? <FeatureExplorer /> : null}</div>;
        })}
      </main>
    </>
  );
}
