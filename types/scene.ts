import type { ComponentType } from "react";

/**
 * Contrat d'une scène de la présentation.
 *
 * Le récit est une suite de scènes déclarées dans `lib/scenes.ts`. Une
 * scène ne connaît ni sa position ni ses voisines : elle reçoit son
 * `meta` et se contente de remplir la hauteur qu'elle a annoncée. C'est
 * ce qui permettra de réordonner le storytelling sans rien recoder.
 */

export type SceneKind =
  /** Plan cinématique : scrub, pin, traversée. Tient tout l'écran. */
  | "cinematic"
  /** Bloc éditorial : texte, chiffres, preuves. Révélation simple. */
  | "editorial"
  /** Démonstration interactive : le prospect manipule quelque chose. */
  | "demo"
  /** Transition : respiration entre deux actes. */
  | "interlude";

/**
 * Ton de la scène. Résout les rôles de couleur (papier, encre, filet,
 * accent) définis dans app/globals.css. La présentation alterne
 * délibérément clair et sombre d'un acte à l'autre.
 */
export type SceneTone = "ivory" | "stone" | "dark";

/**
 * Périmètre commercial de ce que la scène montre.
 *
 * La présentation montre plus de choses que le chantier pilote n'en
 * contient. Sans marquage, un prospect manipule la démonstration de
 * messagerie, s'y projette, et découvre au rendez-vous suivant qu'elle
 * est hors périmètre — au pire moment, celui où la confiance venait de
 * se construire. Le récit doit donc dire lui-même où passe la ligne.
 */
export type SceneScope =
  /** Compris dans le chantier pilote (modules A à F de l'offre). */
  | "pilote"
  /** Montré comme vision, explicitement hors du périmètre du pilote. */
  | "extension";

export interface SceneMeta {
  /** Identifiant stable, utilisé pour l'ancre URL et le chapitrage. */
  id: string;
  /** Fond de la scène. Défaut : ivoire. */
  tone?: SceneTone;
  /** Périmètre commercial. Absent sur les scènes purement narratives. */
  scope?: SceneScope;
  /** Titre court affiché dans la navigation de chapitres. */
  label: string;
  /** Surtitre en DM Mono, optionnel. */
  kicker?: string;
  /** Acte du récit (1..n) — permet de grouper les scènes. */
  act: number;
  kind: SceneKind;
  /**
   * Hauteur de la scène en multiples de hauteur d'écran.
   * 1 = un plein écran sans scrub. 3 = la scène occupe trois écrans de
   * scroll, typiquement pour une timeline pinnée.
   */
  viewports: number;
  /** Retire la scène du récit sans la supprimer du dépôt. */
  draft?: boolean;
}

export interface SceneProps {
  meta: SceneMeta;
}

export interface SceneEntry extends SceneMeta {
  component: ComponentType<SceneProps>;
}
