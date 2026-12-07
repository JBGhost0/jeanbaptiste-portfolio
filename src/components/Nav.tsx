const links: [string, string][] = [
  ["Projets", "#projets"],
  ["Réalisations", "#realisations"],
  ["Expériences", "#experiences"],
  ["Compétences", "#competences"],
  ["Parcours", "#parcours"],
];

export default function Nav() {
  return (
    <header className="nav">
      <nav className="navin" aria-label="Navigation principale">
        <a href="#accueil" className="brand"><span className="spark" />Jean-Baptiste DADA</a>
        <ul>
          {links.map(([label, href]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>
        <a href="#contact" className="btn fill navcta">Me contacter</a>
      </nav>
    </header>
  );
}
