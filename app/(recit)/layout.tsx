import { SmoothScroll } from "@/components/providers/SmoothScroll";

/**
 * Groupe « récit » — la présentation immersive.
 *
 * C'est ici, et nulle part ailleurs, qu'on monte Lenis. Les documents
 * destinés au prospect vivent dans un autre groupe de routes : leur
 * imposer un scroll fluide et une barre d'actes flottante n'aurait aucun
 * sens, et casserait l'impression.
 */
export default function RecitLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SmoothScroll>{children}</SmoothScroll>;
}
