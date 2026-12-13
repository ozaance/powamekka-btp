import Link from "next/link";
import { BrandMark, Kicker, Meta, Wordmark } from "@/components/ui/primitives";
import { CONTACT } from "@/lib/contact";
import { cn } from "@/lib/utils";

/**
 * Enveloppe des documents destinés au prospect.
 *
 * Ces pages ont deux vies : consultées par lien, et imprimées en PDF.
 * La mise en page vise donc la feuille A4 d'abord — largeur de ligne
 * tenue, sections insécables, en-tête et pied répétés par le navigateur.
 *
 * Elles sont toujours sur fond clair. Un document commercial imprimé sur
 * aplat charbon est illisible une fois sorti d'une imprimante de bureau,
 * et coûte une cartouche.
 */
export function DocShell({
  title,
  subtitle,
  kind,
  children,
}: {
  title: string;
  subtitle: string;
  /** Mention de nature, affichée sous le titre. */
  kind: string;
  children: React.ReactNode;
}) {
  return (
    <div className="doc mx-auto w-full max-w-[210mm] px-6 py-10 sm:px-10 print:px-0 print:py-0">
      {/* Retour au récit — à l'écran seulement. */}
      <nav className="mb-10 print:hidden">
        <Link
          href="/documents"
          className="font-mono text-kicker uppercase tracking-[0.12em] text-ink-dim transition-colors hover:text-accent"
        >
          ← Documents
        </Link>
      </nav>

      <header className="border-b border-line-strong pb-5">
        <div className="flex items-center gap-3">
          <BrandMark tone="ink" size={22} priority />
          <Wordmark className="text-[1.05rem]" />
        </div>

        <Kicker className="mt-4">{kind}</Kicker>
        <h1 className="mt-2.5 font-display text-balance text-ink">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
          {subtitle}
        </p>
      </header>

      <main className="space-y-5 pt-5">{children}</main>

      {/* Pied sur une seule ligne : empilé, il coûtait quarante pixels
          de hauteur de page pour trois informations de contact. */}
      <footer className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line-strong pt-4">
        <Meta className="text-ink-soft">
          Powamekka · {CONTACT.email} · powamekka.com
        </Meta>
        <p className="font-display text-[0.95rem] italic text-ink-dim">
          Building the future of business.
        </p>
      </footer>
    </div>
  );
}

/** Section numérotée d'un document. */
export function DocSection({
  n,
  title,
  children,
  className,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("doc-section-root space-y-3", className)}>
      <div className="flex items-baseline gap-4 border-b border-line pb-2">
        <Meta className="shrink-0">{n}</Meta>
        <h2 className="font-display text-ink">{title}</h2>
      </div>
      <div className="space-y-2.5 text-base leading-relaxed text-ink-soft">
        {children}
      </div>
    </section>
  );
}

/** Sous-titre à l'intérieur d'une section. */
export function DocHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="pt-1 font-mono text-kicker uppercase tracking-[0.15em] text-accent">
      {children}
    </h3>
  );
}

/**
 * Liste à puces : filet court plutôt que point, comme dans le récit.
 *
 * `columns` met la liste sur deux colonnes. Sur une feuille A4, une
 * énumération de huit items courts occupe sinon une hauteur sans rapport
 * avec son poids informatif — et la synthèse doit tenir en deux pages.
 */
export function DocList({
  items,
  columns = false,
}: {
  items: React.ReactNode[];
  columns?: boolean;
}) {
  return (
    <ul
      className={cn(
        "space-y-1.5",
        columns && "grid gap-x-8 gap-y-1.5 space-y-0 sm:grid-cols-2",
      )}
    >
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
          <span className="flex-1">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Encadré de mention ou de réserve. */
export function DocNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-l-2 border-l-line-strong pl-5 text-[0.9rem] leading-relaxed text-ink-dim">
      {children}
    </p>
  );
}

/** Phrase de clôture mise en avant. */
export function DocStatement({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-l-2 border-l-accent pl-5 font-display text-[1.15rem] leading-snug text-balance text-ink">
      {children}
    </p>
  );
}
