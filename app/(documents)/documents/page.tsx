import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark, Kicker, Meta, Wordmark } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Documents" };

/**
 * Index des documents destinés au prospect.
 *
 * Page de service, non imprimable : elle sert au commercial à retrouver
 * et à ouvrir chaque document avant un rendez-vous ou un envoi.
 */

const DOCUMENTS = [
  {
    href: "/documents/synthese",
    ref: "A",
    title: "Synthèse exécutive",
    audience: "Dirigeant",
    body: "Le problème, la réponse, le périmètre du pilote et la décision attendue. Deux pages, lisibles en trois minutes.",
  },
  {
    href: "/documents/chantier-pilote",
    ref: "B",
    title: "Programme chantier pilote",
    audience: "Direction et référent opérationnel",
    body: "Fonctionnalités comprises, calendrier, livrables, participation attendue, critères de réussite et hors périmètre. Aucun montant.",
  },
  {
    href: "/documents/accord-de-principe",
    ref: "C",
    title: "Fiche d'accord de principe",
    audience: "Décideurs",
    body: "Se remplit pendant le rendez-vous, à l'écran ou à la main. Formalise les prochaines étapes sans valoir bon de commande.",
  },
];

export default function DocumentsIndexPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-16 sm:px-10">
      <header className="space-y-7 border-b border-line-strong pb-10">
        <div className="flex items-center gap-3">
          <BrandMark tone="ink" size={22} priority />
          <Wordmark className="text-[1.05rem]" />
        </div>
        <Kicker>Intelligence Chantier</Kicker>
        <h1 className="font-display text-display text-balance text-ink">
          Documents destinés au prospect
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">
          Chaque document s&apos;imprime en A4 depuis le navigateur. Le script
          oral, le traitement des objections et les hypothèses de prix
          n&apos;y figurent pas : ils restent internes à POWAMEKKA.
        </p>
      </header>

      <ul className="grid gap-px bg-line pt-px">
        {DOCUMENTS.map((d) => (
          <li key={d.href}>
            <Link
              href={d.href}
              className="group flex flex-col gap-3 bg-paper py-7 transition-colors hover:bg-surface sm:px-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-4">
                  <Meta className="text-accent">{d.ref}</Meta>
                  <h2 className="font-display text-title text-ink">{d.title}</h2>
                </div>
                <Meta>{d.audience}</Meta>
              </div>
              <p className="max-w-2xl text-base leading-relaxed text-ink-soft">
                {d.body}
              </p>
              <span className="font-mono text-kicker uppercase tracking-[0.12em] text-ink-dim transition-colors group-hover:text-accent">
                Ouvrir →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="pt-10">
        <Link
          href="/"
          className="font-mono text-kicker uppercase tracking-[0.12em] text-ink-dim transition-colors hover:text-accent"
        >
          ← Présentation immersive
        </Link>
      </p>
    </div>
  );
}
