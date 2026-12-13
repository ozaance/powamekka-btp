import type { Metadata, Viewport } from "next";
import { Newsreader, Hanken_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

/* ============================================================
   TROIS VOIX, TROIS RÔLES.

   La présentation parle de contrats, de comptes rendus, de délais et de
   responsabilités. Confier tout ce contenu à une seule serif de titrage
   en graisse Light — ce que faisait la version précédente avec Cormorant
   Garamond — produisait deux défauts : les paragraphes devenaient grêles
   à 17 px, et l'ensemble prenait le registre « invitation de mariage »,
   à contresens d'un propos sur le risque contractuel.

   Le système retenu distingue donc :

   - NEWSREADER — la voix éditoriale. Titres, citations, affirmations.
     C'est une serif de LECTURE (axe de taille optique), pas une serif de
     titrage : elle tient aussi bien à 80 px qu'à 20 px, là où Cormorant
     s'effondre sous 24 px.

   - HANKEN GROTESK — la voix opérationnelle. Corps de texte, interfaces,
     libellés de démonstration. Le contenu est documentaire ; une
     grotesque se lit comme un outil, une serif fine comme un ornement.

   - SPACE MONO — la voix technique. Références de pièces, statuts,
     horodatages. Capitales et interlettrage : c'est la signalétique.

   Ces trois familles sont celles du site POWAMEKKA en production. La
   présentation cesse ainsi de contredire la marque qu'elle défend.
   ============================================================ */

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "POWAMEKKA — Intelligence Chantier",
    template: "%s — POWAMEKKA",
  },
  description:
    "Présentation interactive de solutions d'intelligence artificielle sur mesure.",
  // Présentation commerciale : elle ne doit jamais remonter dans un index.
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#F5F2EC",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${newsreader.variable} ${hanken.variable} ${spaceMono.variable} antialiased`}
    >
      {/* Le scroll fluide n'est posé que sur le récit : les documents
          imprimables, eux, doivent défiler et s'imprimer normalement. */}
      <body className="bg-ivory text-charcoal">{children}</body>
    </html>
  );
}
