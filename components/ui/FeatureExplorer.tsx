const FEATURES = [
  { href: "#contrat", title: "Analyse contractuelle", body: "Repérer les prestations potentiellement supplémentaires.", scope: "pilote", number: "01" },
  { href: "#echeances", title: "Échéances", body: "Identifier les actions à traiter en priorité.", scope: "pilote", number: "02" },
  { href: "#contradictions", title: "Comparaison", body: "Retrouver les informations non reprises.", scope: "pilote", number: "03" },
  { href: "#technique", title: "Documentation", body: "Retrouver la bonne fiche technique.", scope: "pilote", number: "04" },
  { href: "#cockpit", title: "Supervision", body: "Visualiser les décisions à prendre.", scope: "pilote", number: "05" },
  { href: "#reunion", title: "Assistant de réunion", body: "Transformer les échanges en actions.", scope: "extension", number: "06" },
  { href: "#messagerie", title: "Messagerie", body: "Organiser les messages et préparer les réponses.", scope: "extension", number: "07" },
] as const;

export function FeatureExplorer() {
  return (
    <section id="possibilites" aria-labelledby="features-title" className="relative z-10 bg-stone py-16 sm:py-24">
      <div className="wrap space-y-7">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-kicker uppercase text-ink-dim">Explorez à votre rythme</p>
          <h2 id="features-title" className="font-display text-display">Les possibilités. À portée de main.</h2>
          <p className="text-lg text-ink-soft">Choisissez une fonctionnalité pour accéder directement à sa présentation. Les démonstrations utilisent des données fictives.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(f => (
            <a key={f.href} href={f.href} className="apple-feature">
              <span className={"apple-scope " + (f.scope === "extension" ? "apple-scope-extension" : "")}>{f.scope === "pilote" ? "Compris dans le pilote" : "Extension envisageable"}</span>
              <span className="font-mono text-xs text-ink-dim">{f.number}</span>
              <h3 className="font-display text-title">{f.title}</h3>
              <p className="text-ink-soft">{f.body}</p>
              <span className="apple-plus" aria-hidden>+</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
