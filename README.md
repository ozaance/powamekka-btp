# POWAMEKKA — INTELLIGENCE CHANTIER

Présentation web immersive, cinématique et interactive destinée à une
entreprise du BTP. Projet **indépendant** du site principal
(`ozaance/realpowamekka`) : aucun fichier n'y est partagé, seules la
direction artistique et les marques officielles sont reprises.

**14 scènes · 4 actes · 6 démonstrations interactives · 22 viewports.**

> Présentation commerciale privée. `noindex`. Aucun déploiement configuré.

---

## Démarrer

```bash
npm install
npm run dev
```

| Script              | Rôle                            |
| ------------------- | ------------------------------- |
| `npm run dev`       | Serveur de développement        |
| `npm run build`     | Build de production             |
| `npm run typecheck` | Vérification TypeScript stricte |
| `npm run lint`      | ESLint (règles Next + React)    |

---

## Direction artistique

**Palette imposée, non négociable.** La typographie, elle, a été revue —
voir « Trois voix typographiques ».

| Token            | Valeur    | Usage                                |
| ---------------- | --------- | ------------------------------------ |
| `ivory`          | `#F5F2EC` | Papier clair                         |
| `stone`          | `#E8E3D9` | Papier teinté                        |
| `sand`           | `#D4C9B0` | Nappe de lumière                     |
| `charcoal`       | `#1C1C1A` | Encre, scènes sombres                |
| `charcoal-light` | `#2E2E2C` | Surfaces sur fond sombre             |
| `bronze`         | `#8B7355` | Accent sur clair                     |
| `bronze-muted`   | `#A68B5B` | Accent sur sombre                    |

### Trois voix typographiques

| Famille            | Rôle                | Emploi                                        |
| ------------------ | ------------------- | --------------------------------------------- |
| **Newsreader**     | Voix éditoriale     | Titres, affirmations, grands chiffres, pièces de chantier, signature |
| **Hanken Grotesk** | Voix opérationnelle | Corps de texte, interfaces, mentions légales   |
| **Space Mono**     | Voix technique      | Références, statuts, horodatages — capitales, `0.15em` |

Ce sont les trois familles du site POWAMEKKA en production.

La version initiale confiait **tout** le texte à Cormorant Garamond en
graisse 300. Deux défauts en découlaient : Cormorant est une serif de
*titrage*, elle devient grêle sous 24 px, donc les paragraphes se
délitaient ; et « très grande serif très fine » est le marqueur le plus
immédiat d'une typographie posée par défaut — registre invitation plutôt
que registre contractuel.

Trois règles qui comptent autant que le choix des familles :

- **la graisse de titrage est 400, jamais 300** ;
- **l'interlettrage se resserre quand le corps grandit** (`-0.028em` sur
  le hero) — sans quoi les grands titres flottent ;
- **une phrase longue ne va jamais en mono capitales.** Les mentions
  légales font jusqu'à 150 signes : elles sont en grotesque bas-de-casse
  à 12,5 px. Une mention illisible ne protège personne.

### Le système de rôles

Aucun composant ne nomme une teinte. Tous nomment un **rôle** —
`paper`, `surface`, `ink`, `ink-soft`, `ink-dim`, `line`, `line-strong`,
`accent` — et le ton de la scène le résout via `data-tone`
(`ivory` / `stone` / `dark`). C'est ce qui permet au même `<Kicker>` ou
`<DemoFrame>` de fonctionner sur ivoire comme sur charbon, sans variante
ni classe conditionnelle, et c'est ce qui rend l'alternance clair/sombre
du récit gratuite.

### Signalétique sans couleur de danger

La palette n'a ni rouge, ni vert, ni orange — et le cahier des charges
interdit d'en ajouter. La gravité se lit donc par le **poids du cadre**
et le **remplissage**, jamais par la teinte :

| Niveau     | Rendu                                   |
| ---------- | --------------------------------------- |
| `neutral`  | filet discret, encre atténuée           |
| `alert`    | cadre bronze, point bronze, texte encre |
| `critical` | aplat d'encre plein, point bronze       |

Le bronze **marque** mais ne porte pas le texte : voir « Contraste ».

---

## Architecture

```
app/
  layout.tsx          Polices, métadonnées, scroll fluide
  page.tsx            Orchestrateur : déroule le registre de scènes
  globals.css         Tokens, rôles, base, accessibilité motion

lib/
  scenes.ts           LE RÉCIT — ordre, actes, tons, hauteurs
  fixtures.ts         TOUTES les données de démonstration (fictives)
  contact.ts          Moyen de contact officiel, isolé
  demos.tsx           Registre des démos, chargées à la demande
  gsap.ts             Enregistrement unique des plugins + courbes
  motion.ts           Durées, courbes, décalages (GSAP ↔ Motion ↔ CSS)
  utils.ts            cn(), interpolations

components/
  scenes/             14 scènes + DemoScene (mise en page partagée)
  demos/              6 démonstrations + DemoFrame, DemoSlot, parts
  art/                Figures vectorielles originales
  motion/             Reveal, SplitLines, Parallax, useSceneProgress
  ui/                 SceneShell, Stage, ActBar, primitives
  providers/          SmoothScroll (Lenis ↔ ScrollTrigger)

hooks/                Préférence motion, media queries, viewport, montage
types/                Contrat de scène, déclarations globales
public/brand/         Marques officielles POWAMEKKA
```

### Le récit

| # | id | Acte | Type | Ton | vp |
|---|----|------|------|-----|----|
| 01 | `ouverture` | I | cinematic | dark | 2 |
| 02 | `quotidien` | I | cinematic | ivory | 2 |
| 03 | `risque` | I | editorial | stone | 1 |
| 04 | `transition` | II | interlude | dark | 1 |
| 05 | `contrat` | II | **demo** | ivory | 2 |
| 06 | `echeances` | II | **demo** | dark | 1 |
| 07 | `contradictions` | II | **demo** | ivory | 2 |
| 08 | `reunion` | III | cinematic | stone | 2 |
| 09 | `messagerie` | III | **demo** | ivory | 2 |
| 10 | `technique` | III | **demo** | stone | 1 |
| 11 | `cockpit` | III | **demo** | ivory | 2 |
| 12 | `extensions` | IV | editorial | dark | 1 |
| 13 | `confiance` | IV | editorial | ivory | 1 |
| 14 | `pilote` | IV | cinematic | dark | 2 |

Réordonner la présentation = réordonner [`lib/scenes.ts`](lib/scenes.ts).
Aucune scène ne connaît ses voisines.

### Périmètre commercial

Chaque scène peut déclarer un `scope` : `"pilote"` (compris dans l'offre
chantier pilote) ou `"extension"` (montré comme vision, explicitement
hors périmètre). Le marqueur s'affiche à côté du surtitre — trait plein
pour ce qui engage, trait tireté pour ce qui n'engage pas.

Les scènes 08 (réunions) et 09 (messagerie) sont marquées `extension`
parce que l'offre pilote exclut l'enregistrement des réunions et la
connexion à la messagerie. **Sans ce marquage, le prospect manipule la
démonstration de messagerie, s'y projette, et découvre au rendez-vous
suivant qu'elle n'est pas au contrat — exactement au moment où la
confiance venait de se construire.**

La scène 14 porte le programme réel : six semaines, quatre phases,
livrables L01 à L07 et jalons J01 à J04.

### Les démonstrations

| Identifiant     | Ce qu'elle prouve                            |
| --------------- | -------------------------------------------- |
| `demo-contract` | Détection d'une prestation hors périmètre    |
| `demo-deadline` | Surveillance des délais                      |
| `demo-compare`  | Détection d'une omission documentaire        |
| `demo-mail`     | Traitement assisté des échanges              |
| `demo-document` | Recherche et transmission documentaire       |
| `demo-cockpit`  | Centralisation multichantier                 |

Aucune n'appelle de service externe. Toutes sont réinitialisables,
utilisables au clavier, et portent une mention permanente « données
fictives ». Ajouter une démo : un composant dans `components/demos/`,
une entrée dans [`lib/demos.tsx`](lib/demos.tsx), un `<DemoSlot id="…" />`.

---

## Documents destinés au prospect

Trois pages imprimables en A4, à `/documents` :

| Route | Document | Destinataire | Pages A4 |
| ----- | -------- | ------------ | -------: |
| `/documents/synthese` | Synthèse exécutive | Dirigeant | 2 |
| `/documents/chantier-pilote` | Programme chantier pilote | Direction et référent | 6 |
| `/documents/accord-de-principe` | Fiche d'accord de principe | Décideurs | 4 |

Elles vivent dans un groupe de routes séparé (`app/(documents)/`) : le
récit garde son scroll fluide et sa barre d'actes, les documents non.

**La fiche d'accord n'a volontairement ni `<form>` ni bouton d'envoi.**
Les champs se remplissent à l'écran et s'impriment remplis, ou
s'impriment vierges pour être remplis à la main — mais rien n'est
transmis nulle part. Un formulaire qui ne transmet rien serait un
mensonge d'interface.

### Composer pour la feuille, pas pour l'écran

L'échelle documentaire (`.doc` dans `globals.css`) est indépendante de
celle du récit : 14 px, interligne 1.5. Le récit tourne à 17 px parce
qu'on le lit en défilant ; un document se lit à distance de lecture, et
la synthèse doit tenir en deux pages.

`break-inside: avoid` ne va que sur les blocs courts (`.doc-section`).
Posé sur une section plus haute qu'une page, il la ferait démarrer en
haut d'une feuille **puis** se couper malgré tout — en perdant le bas de
la feuille précédente.

**Pas de point de rupture Tailwind au-delà de `sm` dans un document.**
Ils suivent la largeur du viewport, pas celle du document : un
`lg:grid-cols-3` donne trois colonnes à l'écran et deux à l'impression.

---

## Règles non négociables

**1. Toute donnée de démonstration passe par
[`lib/fixtures.ts`](lib/fixtures.ts).** Point de contrôle unique de la
confidentialité : aucun nom de chantier réel, aucun nom de personne,
aucune adresse, aucun montant de marché. Rien n'est écrit en dur dans un
composant.

**2. L'état à progression 0 d'une scène cinématique doit être lisible et
complet.** Le scroll transforme une composition déjà lisible ; il ne
révèle jamais l'information essentielle. Sans cette règle, un visiteur
qui refuse le mouvement verrait un plan vide.

**3. Aucune analyse simulée n'est présentée comme réellement exécutée.**
Pas de fausse attente de chargement, pas d'import de document par le
visiteur, mention permanente sur chaque démonstration.

**4. Le contact est celui publié par POWAMEKKA**, isolé dans
[`lib/contact.ts`](lib/contact.ts). Ne pas en inventer, ne pas poser un
formulaire qui ne transmet rien.

---

## Accessibilité du mouvement

`prefers-reduced-motion: reduce` est traité à quatre niveaux :

- Lenis n'est pas monté — le scroll natif reprend la main ;
- aucun ScrollTrigger n'est créé, la progression reste à 0 ;
- `Reveal` ne pose aucune prop d'animation et rend des éléments nus
  (neutraliser la transition en CSS ne suffirait pas : Motion écrit
  `opacity: 0` en style inline) ;
- les scènes cinématiques sont repliées à un écran.

---

## Contraste

Mesuré sur la page rendue, avec compositing alpha correct.

| Combinaison                      | Ratio   |
| -------------------------------- | ------- |
| Titres (encre / papier)          | 15,28:1 |
| Corps (`ink-soft`)               | 8,84:1  |
| Libellés (`ink-dim`)             | ≥ 5:1   |
| Surlignages de passage           | 5,1–6,4:1 |
| Boutons pleins                   | 15,28:1 |
| **Surtitres bronze sur ivoire**  | **4,01:1** |
| **Surtitres bronze sur pierre**  | **3,51:1** |

Les deux dernières lignes sont **sous le seuil AA de 4,5:1** pour du
petit texte. Elles découlent directement de la palette imposée
(`#8B7355` sur `#F5F2EC`) et appellent un arbitrage artistique — voir
le rapport de mission.

---

## Pièges rencontrés, à ne pas réintroduire

**Les styles de base doivent rester dans `@layer base`.** En CSS, une
déclaration hors couche bat n'importe quelle déclaration en couche,
quelle que soit sa spécificité. Un simple `a { color: inherit }` hors
couche battait donc toutes les utilitaires `text-*` de Tailwind, qui
vivent dans `@layer utilities` — le bouton d'appel à l'action final
s'affichait ivoire sur ivoire.

**`tailwind-merge` ignore les tokens de `@theme`.** Il rangeait
`text-kicker` parmi les couleurs et un `text-accent` voisin le
supprimait en silence. Toute nouvelle taille ajoutée au thème doit être
déclarée dans [`lib/utils.ts`](lib/utils.ts).

**Motion garde l'unité de la borne d'arrivée.** Une plage
`["34.8vw", "100svh"]` n'interpole pas depuis 34,8 vw mais depuis
34,8 svh. Exprimer les deux bornes dans la même unité — voir
[`hooks/useViewport.ts`](hooks/useViewport.ts).

**Motion sérialise différemment serveur et client.** Les figures dont
les attributs SVG sont pilotés par des `MotionValue` doivent rendre un
état statique jusqu'au montage ([`hooks/useMounted.ts`](hooks/useMounted.ts)),
sinon l'hydratation échoue.

**`@theme inline` substitue la valeur, pas la variable.** Un token écrit
directement dans `@theme` est inliné à la compilation : le redéfinir dans
une media query ne change rien. Les tailles de titrage passent donc par
`--size-*`, que `@theme` référence — c'est `--size-*` qu'on surcharge.
Et une surcharge doit être déclarée **après** la valeur par défaut :
même spécificité, la dernière gagne.

**Un titre ne doit jamais dépendre d'une animation.** `SplitLines` pose
l'état final directement quand le titre est déjà passé sous la ligne de
déclenchement au moment du découpage. Sans cela, toute scène atteinte par
la navigation d'actes gardait son titre invisible — c'est-à-dire l'usage
normal en rendez-vous.

**Lenis capte la molette au niveau de la fenêtre.** Toute zone
scrollable interne porte `data-lenis-prevent`.

---

## Ce que ce dépôt ne fait pas

- Aucune donnée réelle du prospect, aucun nom de personne.
- Aucun logo inventé : seules les marques officielles (`public/brand/`).
- Aucune connexion à une messagerie, une IA ou une base documentaire.
- Aucun service externe payant pour faire tourner les démonstrations.
- Aucun déploiement.
