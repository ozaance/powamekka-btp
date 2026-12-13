"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/**
 * Registre des démonstrations interactives.
 *
 * Chaque démo est chargée à la demande (`ssr: false`) : elles sont
 * forcément client — pointeur, état, édition — et les charger toutes au
 * premier octet alourdirait l'ouverture du récit, qui est le moment où
 * l'on juge la présentation.
 *
 * `ssr: false` n'est permis que dans un module client : d'où le
 * "use client" en tête de fichier. Une scène serveur qui veut une démo
 * passe par <DemoSlot />, qui est client.
 *
 * Aucune de ces démos n'appelle de service externe. Les résultats sont
 * préparés à partir des scénarios de lib/fixtures.ts.
 */

const skeleton = () => (
  <div className="min-h-64 w-full border border-line bg-surface" />
);

export const demoRegistry = {
  "demo-contract": dynamic(
    () => import("@/components/demos/DemoContract").then((m) => m.DemoContract),
    { ssr: false, loading: skeleton },
  ),
  "demo-deadline": dynamic(
    () => import("@/components/demos/DemoDeadline").then((m) => m.DemoDeadline),
    { ssr: false, loading: skeleton },
  ),
  "demo-compare": dynamic(
    () => import("@/components/demos/DemoCompare").then((m) => m.DemoCompare),
    { ssr: false, loading: skeleton },
  ),
  "demo-mail": dynamic(
    () => import("@/components/demos/DemoMail").then((m) => m.DemoMail),
    { ssr: false, loading: skeleton },
  ),
  "demo-document": dynamic(
    () => import("@/components/demos/DemoDocument").then((m) => m.DemoDocument),
    { ssr: false, loading: skeleton },
  ),
  "demo-cockpit": dynamic(
    () => import("@/components/demos/DemoCockpit").then((m) => m.DemoCockpit),
    { ssr: false, loading: skeleton },
  ),
} satisfies Record<string, ComponentType<Record<string, never>>>;

export type DemoId = keyof typeof demoRegistry;
