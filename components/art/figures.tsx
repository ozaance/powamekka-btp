"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useMounted } from "@/hooks/useMounted";

/** Arrondi stable, pour que serveur et client écrivent la même chaîne. */
const round = (n: number) => Math.round(n * 1000) / 1000;

/* ============================================================
   Figures vectorielles originales.
   Lignes uniquement, rôles de couleur uniquement.
   ============================================================ */

/* ---------------------------------------------------------------
   CHAMP DOCUMENTAIRE — scène 02
   Vue de dessus d'un plan de travail. Six pièces réparties autour
   d'une structure centrale. Au scroll elles se rapprochent et les
   liens se multiplient : l'accumulation, pas le désordre.
   --------------------------------------------------------------- */

const PIECES = [
  { x: 96, y: 86, w: 108, h: 76, label: "Réunions", lines: 4 },
  { x: 318, y: 68, w: 118, h: 84, label: "Comptes rendus", lines: 5 },
  { x: 60, y: 252, w: 112, h: 78, label: "Plannings", lines: 3 },
  { x: 352, y: 246, w: 104, h: 86, label: "CCTP", lines: 6 },
  { x: 152, y: 352, w: 120, h: 70, label: "Situations de travaux", lines: 4 },
  { x: 330, y: 376, w: 100, h: 66, label: "Sous-traitants", lines: 3 },
];

const FIELD_W = 540;
const FIELD_H = 480;
const FIELD_CX = FIELD_W / 2;
const FIELD_CY = 232;

export function DocField({
  progress,
  className,
}: {
  progress?: MotionValue<number>;
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${FIELD_W} ${FIELD_H}`}
      className={className}
      role="img"
      aria-label="Plan de travail vu du dessus : réunions, comptes rendus, plannings, CCTP, situations de travaux et sous-traitants convergent vers une opération centrale"
      fill="none"
    >
      {/* Trame technique de fond */}
      <g opacity={0.14}>
        {Array.from({ length: 9 }, (_, i) => (
          <line
            key={`v${i}`}
            x1={(i + 1) * (FIELD_W / 10)}
            y1={0}
            x2={(i + 1) * (FIELD_W / 10)}
            y2={FIELD_H}
            stroke="var(--ink)"
            strokeWidth={0.5}
          />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <line
            key={`h${i}`}
            x1={0}
            y1={(i + 1) * (FIELD_H / 9)}
            x2={FIELD_W}
            y2={(i + 1) * (FIELD_H / 9)}
            stroke="var(--ink)"
            strokeWidth={0.5}
          />
        ))}
      </g>

      {/* Noyau : l'opération */}
      <rect
        x={FIELD_CX - 54}
        y={FIELD_CY - 38}
        width={108}
        height={76}
        stroke="var(--accent)"
        strokeWidth={1.25}
      />
      <text
        x={FIELD_CX}
        y={FIELD_CY + 4}
        textAnchor="middle"
        fill="var(--accent)"
        className="font-mono"
        style={{ fontSize: 9.5, letterSpacing: "0.14em" }}
      >
        OPÉRATION
      </text>

      {PIECES.map((p, i) => (
        <Piece key={p.label} piece={p} index={i} progress={progress} />
      ))}
    </svg>
  );
}

function Piece({
  piece,
  index,
  progress,
}: {
  piece: (typeof PIECES)[number];
  index: number;
  progress?: MotionValue<number>;
}) {
  const cx = piece.x + piece.w / 2;
  const cy = piece.y + piece.h / 2;

  // Rapprochement : chaque pièce glisse d'un quart de sa distance au
  // noyau. Assez pour que la densité se voie, assez peu pour que rien
  // ne se chevauche ni ne sorte du cadre.
  const dx = (FIELD_CX - cx) * 0.26;
  const dy = (FIELD_CY - cy) * 0.26;

  const zero = useMotionValue(0);
  const movedX = useTransform(progress ?? zero, [0, 1], [0, dx]);
  const movedY = useTransform(progress ?? zero, [0, 1], [0, dy]);
  const linkOpacity = useTransform(progress ?? zero, [0, 1], [0.12, 0.6]);

  return (
    <>
      <motion.line
        x1={cx}
        y1={cy}
        x2={FIELD_CX}
        y2={FIELD_CY}
        stroke="var(--accent)"
        strokeWidth={0.75}
        style={{ opacity: progress ? linkOpacity : 0.12 }}
      />
      <motion.g style={progress ? { x: movedX, y: movedY } : undefined}>
        <rect
          x={piece.x}
          y={piece.y}
          width={piece.w}
          height={piece.h}
          fill="var(--paper)"
          stroke="var(--ink)"
          strokeWidth={0.9}
          opacity={0.9}
        />
        {/* Lignes de texte stylisées */}
        {Array.from({ length: piece.lines }, (_, l) => (
          <line
            key={l}
            x1={piece.x + 12}
            y1={piece.y + 26 + l * 10}
            x2={piece.x + piece.w - (l % 3 === 2 ? 34 : 12)}
            y2={piece.y + 26 + l * 10}
            stroke="var(--ink)"
            strokeWidth={0.75}
            opacity={0.34}
          />
        ))}
        <text
          x={piece.x + 12}
          y={piece.y + 16}
          fill="var(--accent)"
          className="font-mono"
          style={{ fontSize: 8, letterSpacing: "0.12em" }}
        >
          {piece.label.toUpperCase()}
        </text>
        <title>{piece.label}</title>
      </motion.g>
      <desc>{index}</desc>
    </>
  );
}

/* ---------------------------------------------------------------
   ONDE → TRANSCRIPTION — scène 08
   L'onde audio se résout en lignes de texte. Une seule figure, deux
   lectures, pour montrer la transformation plutôt que de la raconter.
   --------------------------------------------------------------- */

const BARS = 56;

export function Waveform({
  progress,
  className,
}: {
  progress?: MotionValue<number>;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 520 160"
      className={className}
      role="img"
      aria-label="Une onde audio se transformant progressivement en lignes de transcription"
      fill="none"
    >
      {Array.from({ length: BARS }, (_, i) => (
        <Bar key={i} index={i} progress={progress} />
      ))}
    </svg>
  );
}

function Bar({
  index,
  progress,
}: {
  index: number;
  progress?: MotionValue<number>;
}) {
  const mounted = useMounted();

  const x = round(12 + index * ((520 - 24) / BARS));

  // Hauteur pseudo-aléatoire mais déterministe : pas de Math.random,
  // sinon le rendu serveur et le rendu client divergeraient. Les valeurs
  // sont arrondies pour la même raison.
  const seed = Math.sin(index * 12.9898) * 43758.5453;
  const amp = round(14 + Math.abs(seed - Math.floor(seed)) * 52);
  const restY = round(80 - amp / 2);

  // Les barres se couchent en lignes de texte, de gauche à droite.
  const start = round(index / BARS);
  const zero = useMotionValue(0);
  const from = round(start * 0.7);
  const to = round(start * 0.7 + 0.3);

  const h = useTransform(progress ?? zero, [from, to], [amp, 2.5]);
  const yPos = useTransform(
    progress ?? zero,
    [from, to],
    [restY, round(42 + (index % 4) * 24)],
  );
  const w = useTransform(
    progress ?? zero,
    [from, to],
    [2, round((520 - 24) / BARS - 1.5)],
  );

  // Tant que le composant n'est pas monté, on rend une barre statique
  // identique à l'état de repos : Motion sérialise les attributs pilotés
  // par MotionValue avec une précision différente côté serveur, ce qui
  // provoquait une erreur d'hydratation. L'état statique est exactement
  // l'état à progression 0, donc rien ne saute à la prise en main.
  if (!mounted || !progress) {
    return (
      <rect
        x={x}
        y={restY}
        width={2}
        height={amp}
        fill="var(--accent)"
        opacity={0.75}
      />
    );
  }

  return (
    <motion.rect
      x={x}
      style={{ height: h, y: yPos, width: w }}
      fill="var(--accent)"
      opacity={0.75}
    />
  );
}

/* ---------------------------------------------------------------
   COUCHES DE PROTECTION — scène 13
   Un noyau documentaire, des couches concentriques. Pas de cadenas :
   la DA n'a pas besoin de métaphore illustrative.
   --------------------------------------------------------------- */

export function ProtectionLayers({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role="img"
      aria-label="Un noyau documentaire entouré de plusieurs couches de protection"
      fill="none"
    >
      {[160, 124, 88].map((r, i) => (
        <rect
          key={r}
          x={200 - r}
          y={200 - r}
          width={r * 2}
          height={r * 2}
          stroke={i === 2 ? "var(--accent)" : "var(--ink)"}
          strokeWidth={i === 2 ? 1.25 : 0.75}
          opacity={i === 2 ? 0.8 : 0.26 + i * 0.1}
          transform={`rotate(${i * 15} 200 200)`}
        />
      ))}

      <rect
        x={160}
        y={168}
        width={80}
        height={64}
        stroke="var(--accent)"
        strokeWidth={1.25}
      />
      {[0, 1, 2].map((l) => (
        <line
          key={l}
          x1={172}
          y1={186 + l * 12}
          x2={l === 2 ? 212 : 228}
          y2={186 + l * 12}
          stroke="var(--ink)"
          strokeWidth={0.9}
          opacity={0.4}
        />
      ))}
    </svg>
  );
}

/* ---------------------------------------------------------------
   PICTOGRAMMES DE MODULE — scène 12
   Quatre figures linéaires, même grille, même épaisseur.
   --------------------------------------------------------------- */

export type ModuleGlyph = "marge" | "sous-traitance" | "tresorerie" | "litige";

export function Glyph({
  name,
  className,
}: {
  name: ModuleGlyph;
  className?: string;
}) {
  const common = {
    stroke: "var(--accent)",
    strokeWidth: 1,
    fill: "none" as const,
  };

  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none">
      {name === "marge" ? (
        <>
          <path d="M6 38 L18 24 L28 30 L42 10" {...common} />
          <path d="M42 10 L42 20 M42 10 L32 10" {...common} />
          <line x1="6" y1="42" x2="42" y2="42" {...common} opacity={0.4} />
        </>
      ) : null}

      {name === "sous-traitance" ? (
        <>
          <rect x="18" y="6" width="12" height="10" {...common} />
          <rect x="4" y="32" width="12" height="10" {...common} />
          <rect x="32" y="32" width="12" height="10" {...common} />
          <path d="M24 16 L24 24 M10 32 L10 24 L38 24 L38 32" {...common} />
        </>
      ) : null}

      {name === "tresorerie" ? (
        <>
          <rect x="5" y="14" width="38" height="24" {...common} />
          <line x1="5" y1="22" x2="43" y2="22" {...common} opacity={0.5} />
          <path d="M14 8 L24 8 M24 8 L24 14" {...common} />
          <circle cx="24" cy="30" r="4" {...common} />
        </>
      ) : null}

      {name === "litige" ? (
        <>
          <path d="M12 6 L30 6 L36 12 L36 42 L12 42 Z" {...common} />
          <path d="M30 6 L30 12 L36 12" {...common} />
          <line x1="18" y1="22" x2="30" y2="22" {...common} opacity={0.6} />
          <line x1="18" y1="30" x2="26" y2="30" {...common} opacity={0.6} />
        </>
      ) : null}
    </svg>
  );
}
