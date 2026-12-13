import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Le dossier parent (~) contient un package-lock.json : sans cette ligne,
  // Turbopack remonte jusqu'au home et prend tout le répertoire personnel
  // pour racine du projet.
  turbopack: {
    root: path.resolve(import.meta.dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Présentation entièrement statique : aucun accès dynamique, donc le
  // shell est prérendu en entier. Les deux drapeaux deviennent le
  // comportement par défaut à la prochaine majeure.
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
