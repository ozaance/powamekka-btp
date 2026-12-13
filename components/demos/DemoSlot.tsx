"use client";

import { demoRegistry, type DemoId } from "@/lib/demos";
import { DemoPlaceholder } from "./DemoFrame";

/**
 * Point d'insertion d'une démo dans une scène, par identifiant.
 * Une scène serveur peut ainsi réclamer une démo sans importer de code
 * client, et un identifiant inconnu retombe sur un emplacement réservé
 * au lieu de casser le rendu.
 */
export function DemoSlot({
  id,
  fallbackLabel = "Démonstration",
  note,
}: {
  id: DemoId | (string & {});
  fallbackLabel?: string;
  note?: string;
}) {
  const Demo = demoRegistry[id as DemoId];

  if (!Demo) {
    return <DemoPlaceholder label={fallbackLabel} note={note} />;
  }

  return <Demo />;
}
