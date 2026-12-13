"use client";

import { useEffect, useState } from "react";
import { BrandMark, Wordmark } from "./primitives";
import { cn } from "@/lib/utils";
import { CONTACT } from "@/lib/contact";
import type { SceneTone } from "@/types/scene";

type Act = { act: number; roman: string; label: string; anchor: string };
type SceneRef = { id: string; tone: SceneTone };

/**
 * Barre de navigation par actes, et accès permanent au chantier pilote.
 *
 * Deux exigences du cahier des charges : « navigation directe par actes »
 * et « accès permanent à la proposition de chantier pilote ». Aucun
 * visiteur ne doit avoir à manipuler les six démonstrations pour
 * atteindre la conclusion.
 *
 * La barre traverse des scènes claires et des scènes sombres. Plutôt que
 * de la forcer dans une teinte, elle lit le ton de la scène sous elle et
 * se pose en `data-tone` : les rôles de couleur font le reste.
 */
export function ActBar({
  acts,
  scenes,
}: {
  acts: Act[];
  scenes: SceneRef[];
}) {
  const [activeAct, setActiveAct] = useState<number>(acts[0]?.act ?? 1);
  const [tone, setTone] = useState<SceneTone>(scenes[0]?.tone ?? "ivory");
  const [condensed, setCondensed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = scenes
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    /**
     * La barre reflète la scène qui passe DERRIÈRE elle.
     *
     * Calcul direct par rectangles plutôt qu'IntersectionObserver : avec
     * des scènes de hauteurs très différentes, comparer leurs
     * `intersectionRatio` sur une bande de soixante pixels n'a pas de
     * sens, et l'observateur restait bloqué sur le ton précédent après un
     * saut d'ancre — une bande sombre en travers d'une scène claire. Or
     * sauter d'un acte à l'autre est précisément ce que cette barre sert
     * à faire.
     */
    const update = () => {
      const ligne = 64; // juste sous la barre
      const derriere = sections.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= ligne && r.bottom > ligne;
      });

      if (derriere) {
        setTone((derriere.dataset.tone as SceneTone) ?? "ivory");
        setActiveAct(Number(derriere.dataset.act ?? 1));
      }

      setCondensed(window.scrollY > 80);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [scenes]);

  return (
    <header
      data-tone={tone === "dark" ? "dark" : undefined}
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "flex items-center justify-between gap-4",
        "px-[var(--pad)] text-ink",
        "transition-[padding,background-color,border-color] duration-500 ease-[var(--ease-cine)]",
        "border-b",
        condensed
          ? "border-b-line bg-paper/88 py-3 backdrop-blur-md"
          : "border-b-transparent bg-transparent py-5",
      )}
    >
      <a
        href="#ouverture"
        className="flex shrink-0 items-center gap-3 py-2"
        aria-label="Retour à l'ouverture"
      >
        <BrandMark tone={tone === "dark" ? "bone" : "ink"} size={20} priority />
        <Wordmark className="hidden text-[0.95rem] sm:inline" />
      </a>

      <nav aria-label="Actes" className="hidden xl:block">
        <ul className="flex items-center gap-7">
          {acts.map((a) => {
            const current = a.act === activeAct;
            return (
              <li key={a.act}>
                <a
                  href={`#${a.anchor}`}
                  aria-current={current ? "true" : undefined}
                  className="group flex items-baseline gap-2"
                >
                  <span
                    className={cn(
                      "font-mono text-kicker uppercase tracking-[0.15em] transition-colors duration-300",
                      current ? "text-accent" : "text-ink-dim",
                    )}
                  >
                    {a.roman}
                  </span>
                  <span
                    className={cn(
                      "text-[0.95rem] transition-colors duration-300",
                      current
                        ? "text-ink"
                        : "text-ink-dim group-hover:text-ink",
                    )}
                  >
                    {a.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
      <button type="button" className="apple-button xl:hidden" aria-expanded={menuOpen} aria-controls="mobile-explorer" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? "Fermer" : "Explorer"}</button>
      <a
        href="#pilote"
        className={cn(
          "shrink-0 rounded-full border border-ink px-4 py-2.5 sm:px-5",
          "font-mono text-kicker uppercase tracking-[0.12em]",
          "transition-colors duration-300 ease-[var(--ease-cine)]",
          "hover:bg-ink hover:text-paper",
        )}
      >
        <span className="hidden sm:inline">Chantier pilote</span>
        <span className="sm:hidden">Pilote</span>
      </a>

      </div>
      {menuOpen ? <nav id="mobile-explorer" aria-label="Explorer la présentation" className="absolute inset-x-0 top-full max-h-[75svh] overflow-y-auto border-b border-line bg-paper px-6 py-5 shadow-lg xl:hidden" data-lenis-prevent>
        <a className="block py-3 font-medium" href="#possibilites" onClick={() => setMenuOpen(false)}>Toutes les fonctionnalités →</a>
        {acts.map(a => <a key={a.act} className="block border-t border-line py-3" href={`#${a.anchor}`} onClick={() => setMenuOpen(false)}>{a.roman} · {a.label}</a>)}
        <a className="block border-t border-line py-3" href="/documents/synthese">Synthèse exécutive →</a>
      </nav> : null}
      <span className="sr-only">
        Contact direct : <a href={CONTACT.mailto}>{CONTACT.email}</a>
      </span>
    </header>
  );
}
