import type { SceneMeta } from "@/types/scene";
import { cn } from "@/lib/utils";

/**
 * Enveloppe commune à toutes les scènes.
 *
 * Elle fait quatre choses, et rien d'autre : poser l'ancre du chapitrage,
 * réserver la hauteur de scroll annoncée dans `meta.viewports`, exposer
 * l'acte en attribut de données, et résoudre le ton — c'est
 * `data-tone` qui redéfinit les rôles de couleur pour tout ce que la
 * scène contient.
 *
 * La hauteur est en `svh` : sur mobile, `vh` inclut la barre d'adresse et
 * la scène déborderait d'un plein écran au premier scroll.
 */
export function SceneShell({
  meta,
  children,
  className,
  ref,
}: {
  meta: SceneMeta;
  children: React.ReactNode;
  className?: string;
  /** Passé par les scènes qui suivent leur propre progression de scroll. */
  ref?: React.Ref<HTMLElement | null>;
}) {
  const tone = meta.tone ?? "ivory";

  return (
    <section
      ref={ref as React.Ref<HTMLElement>}
      id={meta.id}
      data-scene={meta.id}
      data-kind={meta.kind}
      data-act={meta.act}
      data-tone={tone}
      aria-label={meta.label}
      className={cn("relative z-10", className)}
      style={{ minHeight: `calc(${meta.viewports} * 100svh)` }}
    >
      {children}
    </section>
  );
}

/**
 * Plan plein écran épinglé, à placer en premier enfant d'une scène dont
 * la progression est suivie par `useSceneProgress({ pin: true })`.
 */
export function Stage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        // `pt` réserve la hauteur de la barre d'actes, qui est fixe et
        // flotte au-dessus : sans elle, le surtitre des scènes épinglées
        // passait dessous.
        "flex h-[100svh] w-full items-center justify-center overflow-hidden",
        "pt-16 sm:pt-20",
        className,
      )}
    >
      {children}
    </div>
  );
}
