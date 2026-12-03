const links: [string, string][] = [
  ["Profil", "#profil"],
  ["Compétences", "#competences"],
  ["Parcours", "#parcours"],
  ["Expérience", "#experience"],
  ["Projets", "#projets"],
  ["Réalisations", "#realisations"],
  ["Passe-temps", "#passe-temps"],
  ["Contact", "#contact"],
];

export default function Nav() {
  return (
    <header className="nav">
      <nav className="navin" aria-label="Navigation principale">
        <a href="#accueil" className="brand">J.-B. Mahougnon DADA</a>
        <ul>
          {links.map(([label, href]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
