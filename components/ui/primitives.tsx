import Image from "next/image";
import { cn } from "@/lib/utils";

/* ============================================================
   Primitives graphiques de la DA POWAMEKKA.

   Aucune ne nomme une teinte : toutes passent par les rôles
   (`ink`, `accent`, `line`, `surface`, `paper`) que `data-tone` résout
   sur la scène. Un même composant fonctionne donc sur ivoire, sur
   pierre et sur charbon, sans variante.
   ============================================================ */

/** Surtitre en DM Mono, lettres espacées, couleur d'accent. */
export function Kicker({
  children,
  className,
  as: Tag = "span",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "p" | "h2" | "div";
}) {
  return (
    <Tag
      className={cn(
        "block font-mono text-kicker uppercase tracking-[0.15em] text-accent",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Libellé technique neutre : références, métadonnées, statuts secondaires. */
export function Meta({
  children,
  className,
  as: Tag = "span",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "p" | "div" | "dt" | "dd";
}) {
  return (
    <Tag
      className={cn(
        "block font-mono text-kicker uppercase tracking-[0.12em] text-ink-dim",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Filet horizontal — la seule séparation admise dans la DA. */
export function Rule({
  className,
  tone = "soft",
}: {
  className?: string;
  tone?: "soft" | "strong" | "accent";
}) {
  return (
    <hr
      className={cn(
        "border-0 border-t",
        tone === "soft" && "border-t-line",
        tone === "strong" && "border-t-line-strong",
        tone === "accent" && "border-t-accent",
        className,
      )}
    />
  );
}

/**
 * Statut.
 *
 * Point dur de la DA : la palette n'a ni rouge, ni vert, ni orange. La
 * gravité se lit donc par le poids du cadre et par le remplissage, jamais
 * par la teinte — `neutral` est un simple filet, `alert` est cerné
 * d'accent, `critical` est un aplat plein. Le bronze marque, il ne porte
 * pas le texte : voir les mesures de contraste ci-dessous.
 */
export function Status({
  children,
  level = "neutral",
  className,
}: {
  children: React.ReactNode;
  level?: "neutral" | "alert" | "critical";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-start gap-2 border px-3 py-1.5",
        // Pas de `whitespace-nowrap` : des libellés comme « Prestation
        // supplémentaire potentielle » forçaient la page à s'élargir
        // au-delà du viewport sur téléphone.
        "font-mono text-kicker uppercase tracking-[0.12em] text-balance",
        level === "neutral" && "border-line-strong text-ink-dim",
        // Le texte d'un statut « alerte » est à l'encre, pas au bronze :
        // bronze sur ivoire mesure 4,01:1, sous le seuil AA de 4,5 pour
        // du petit texte. Le bronze reste porté par le cadre et le point,
        // où il signale sans avoir à être lu.
        level === "alert" && "border-accent text-ink",
        // Idem pour « critique » : un aplat bronze plafonne à 4,01:1 quel
        // que soit le texte posé dessus. L'aplat est donc à l'encre, et
        // l'escalade se lit filet → cadre bronze → aplat plein.
        level === "critical" && "border-ink bg-ink text-paper",
        className,
      )}
    >
      {level !== "neutral" ? (
        <span
          aria-hidden
          // Le point est bronze dans les deux cas, y compris sur l'aplat
          // d'encre : c'est lui qui porte la couleur d'alerte quand le
          // texte ne peut plus le faire.
          className="mt-[0.42em] h-1.5 w-1.5 shrink-0 bg-accent"
        />
      ) : null}
      {children}
    </span>
  );
}

/**
 * Marqueur de périmètre commercial.
 *
 * Dit, sur la scène elle-même, si ce qui est montré est compris dans le
 * chantier pilote ou s'il s'agit d'une extension envisageable. Le trait
 * plein engage, le trait tireté n'engage pas : la distinction se lit
 * avant même qu'on ait lu le libellé.
 */
export function ScopeTag({
  scope,
  className,
}: {
  scope: "pilote" | "extension";
  className?: string;
}) {
  const pilote = scope === "pilote";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-3 py-1.5",
        "font-mono text-kicker uppercase tracking-[0.12em]",
        pilote
          ? "border-accent text-ink"
          : "border-dashed border-line-strong text-ink-dim",
        className,
      )}
    >
      {pilote ? (
        <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-accent" />
      ) : null}
      {pilote ? "Compris dans le chantier pilote" : "Extension envisageable"}
    </span>
  );
}

/** Numéro de scène, façon repère de plan. */
export function SceneIndex({
  index,
  total,
  className,
}: {
  index: number;
  total: number;
  className?: string;
}) {
  return (
    <span className={cn("font-mono text-kicker text-ink-dim", className)}>
      {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
    </span>
  );
}

type MarkTone = "ink" | "bone" | "gold";

/** Marque POWAMEKKA — reprise telle quelle des ressources officielles. */
export function BrandMark({
  tone = "ink",
  size = 24,
  className,
  priority,
}: {
  tone?: MarkTone;
  size?: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={`/brand/logo-mark-${tone}.png`}
      alt="POWAMEKKA"
      width={Math.round((size * 506) / 552)}
      height={size}
      priority={priority}
      className={cn("w-auto select-none", className)}
      style={{ height: size }}
    />
  );
}

/** Mot-marque typographique, à poser à côté de la marque. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display font-medium tracking-[0.22em] pl-[0.22em]",
        className,
      )}
    >
      POWAMEKKA
    </span>
  );
}

type ActionProps = React.ComponentPropsWithoutRef<"a"> & {
  variant?: "solid" | "outline";
};

/** Lien d'action — bordure franche, DM Mono, inversion au survol. */
export function Action({
  children,
  className,
  variant = "solid",
  ...rest
}: ActionProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center gap-2 border border-ink px-7 py-4",
        "font-mono text-xs tracking-[0.05em] uppercase",
        "transition-colors duration-300 ease-[var(--ease-cine)]",
        variant === "solid" &&
          "bg-ink text-paper hover:bg-transparent hover:text-ink",
        variant === "outline" &&
          "bg-transparent text-ink hover:bg-ink hover:text-paper",
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Bouton d'action interne à une démonstration. */
export function Control({
  children,
  className,
  variant = "solid",
  ...rest
}: React.ComponentPropsWithoutRef<"button"> & {
  variant?: "solid" | "outline" | "quiet";
}) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center gap-2 border px-5 py-3",
        "font-mono text-kicker tracking-[0.12em] uppercase",
        "transition-colors duration-300 ease-[var(--ease-cine)]",
        "disabled:cursor-not-allowed disabled:opacity-40",
        variant === "solid" &&
          "border-ink bg-ink text-paper enabled:hover:bg-transparent enabled:hover:text-ink",
        variant === "outline" &&
          "border-ink bg-transparent text-ink enabled:hover:bg-ink enabled:hover:text-paper",
        variant === "quiet" &&
          "border-line-strong bg-transparent text-ink-dim enabled:hover:border-ink enabled:hover:text-ink",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/**
 * Mention obligatoire (données fictives, réserves juridiques).
 *
 * Le cahier des charges impose qu'elle soit permanente. Elle est donc
 * écrite pour être lue : grotesque, bas-de-casse, 12,5 px. Les capitales
 * en mono conviennent à un statut de trois mots ; sur une phrase de cent
 * cinquante signes elles rendent le texte illisible, et une mention
 * qu'on ne peut pas lire ne protège personne.
 */
export function Disclaimer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "border-t border-line pt-3",
        "text-[0.78rem] leading-relaxed tracking-normal text-ink-dim",
        className,
      )}
    >
      {children}
    </p>
  );
}
