"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * Structure architecturale axonométrique.
 *
 * Motif central de la présentation : les niveaux empilés figurent les
 * lots, les documents et les responsabilités d'une même opération.
 * Elle ouvre le récit (scène 01, les niveaux se séparent et se relient)
 * et le referme (scène 14, les niveaux convergent). C'est le même objet
 * des deux côtés : c'est ce qui fait que la fin répond au début.
 *
 * Dessin original, en lignes. Pas d'aplat, pas d'ombre : la DA ne
 * supporte ni l'un ni l'autre.
 */

const W = 520;
const H = 420;

/** Demi-largeur et demi-hauteur du losange isométrique d'un niveau. */
const DX = 170;
const DY = 86;

const CX = W / 2;

type Level = {
  /** Position verticale au repos, du haut vers le bas. */
  y: number;
  /** Échelle du losange — les niveaux bas sont plus larges. */
  scale: number;
  label: string;
};

const LEVELS: Level[] = [
  { y: 112, scale: 0.68, label: "Décisions" },
  { y: 182, scale: 0.8, label: "Documents" },
  { y: 252, scale: 0.92, label: "Lots" },
  { y: 322, scale: 1, label: "Opération" },
];

function diamond(cx: number, cy: number, scale: number) {
  const dx = DX * scale;
  const dy = DY * scale;
  return `${cx},${cy - dy} ${cx + dx},${cy} ${cx},${cy + dy} ${cx - dx},${cy}`;
}

export function ArchStructure({
  progress,
  /** "open" écarte les niveaux au scroll, "converge" les rassemble. */
  mode = "open",
  className,
  showLabels = false,
}: {
  progress?: MotionValue<number>;
  mode?: "open" | "converge";
  className?: string;
  showLabels?: boolean;
}) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label="Structure axonométrique représentant les niveaux d'une opération de construction"
      fill="none"
    >
      {/* Montants : ils relient les niveaux entre eux. */}
      <Struts progress={progress} mode={mode} />

      {LEVELS.map((lvl, i) => (
        <LevelShape
          key={lvl.y}
          level={lvl}
          index={i}
          progress={progress}
          mode={mode}
          showLabel={showLabels}
        />
      ))}
    </svg>
  );
}

/** Décalage vertical d'un niveau, selon le mode et la progression. */
function useLevelOffset(
  index: number,
  progress: MotionValue<number> | undefined,
  mode: "open" | "converge",
) {
  // Les niveaux hauts s'écartent vers le haut, les bas vers le bas :
  // l'écartement est symétrique autour du centre de la pile.
  const direction = index - (LEVELS.length - 1) / 2;
  const amplitude = direction * 26;

  // `useMotionValue` et non `useTransform(() => 0)` : ce dernier infère
  // un type littéral, incompatible avec MotionValue<number>.
  const fallback = useMotionValue(0);
  const moving = useTransform(
    progress ?? fallback,
    [0, 1],
    mode === "open" ? [0, amplitude] : [amplitude, 0],
  );

  return progress ? moving : fallback;
}

function LevelShape({
  level,
  index,
  progress,
  mode,
  showLabel,
}: {
  level: Level;
  index: number;
  progress?: MotionValue<number>;
  mode: "open" | "converge";
  showLabel: boolean;
}) {
  const y = useLevelOffset(index, progress, mode);

  return (
    <motion.g style={{ y }}>
      <polygon
        points={diamond(CX, level.y, level.scale)}
        stroke="var(--accent)"
        strokeWidth={1}
        opacity={0.55 + index * 0.12}
      />
      {/* Diagonales internes : trame technique, très discrète. */}
      <line
        x1={CX - DX * level.scale}
        y1={level.y}
        x2={CX + DX * level.scale}
        y2={level.y}
        stroke="var(--ink)"
        strokeWidth={0.5}
        opacity={0.18}
      />
      {showLabel ? (
        <text
          x={CX + DX * level.scale + 14}
          y={level.y + 4}
          fill="var(--ink-dim)"
          className="font-mono"
          style={{ fontSize: 10, letterSpacing: "0.12em" }}
        >
          {level.label.toUpperCase()}
        </text>
      ) : null}
    </motion.g>
  );
}

/**
 * Montants verticaux.
 *
 * Ils relient les sommets des losanges. En mode "open", ils s'allongent
 * et gagnent en opacité : c'est l'apparition des liens entre niveaux —
 * exactement ce que le produit prétend créer.
 */
function Struts({
  progress,
  mode,
}: {
  progress?: MotionValue<number>;
  mode: "open" | "converge";
}) {
  const fallback = useMotionValue(mode === "open" ? 0.18 : 0.75);
  const live = useTransform(
    progress ?? fallback,
    [0, 1],
    mode === "open" ? [0.18, 0.8] : [0.3, 0.85],
  );
  const opacity = progress ? live : fallback;

  const top = LEVELS[0];
  const bottom = LEVELS[LEVELS.length - 1];

  const corners: Array<[number, number]> = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  return (
    <motion.g style={{ opacity }}>
      {corners.map(([sx, sy], i) => (
        <line
          key={i}
          x1={CX + sx * DX * top.scale}
          y1={top.y + sy * DY * top.scale}
          x2={CX + sx * DX * bottom.scale}
          y2={bottom.y + sy * DY * bottom.scale}
          stroke="var(--ink)"
          strokeWidth={0.75}
        />
      ))}
    </motion.g>
  );
}
