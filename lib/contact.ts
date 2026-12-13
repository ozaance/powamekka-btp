/**
 * Moyen de contact officiel.
 *
 * Le cahier des charges interdit d'inventer une adresse ou de poser un
 * formulaire qui ne transmet rien. Cette adresse est celle publiée par
 * POWAMEKKA sur son site de production — elle n'est pas inventée pour
 * cette présentation, et c'est pourquoi elle est isolée ici plutôt
 * qu'écrite en dur dans une scène.
 *
 * Source : www.powamekka.com (pied de page et pages services).
 */
export const CONTACT = {
  email: "contact@powamekka.com",
  site: "https://www.powamekka.com",
  get mailto() {
    const subject = encodeURIComponent(
      "Intelligence Chantier — demande de rendez-vous de cadrage",
    );
    return `mailto:${this.email}?subject=${subject}`;
  },
} as const;
