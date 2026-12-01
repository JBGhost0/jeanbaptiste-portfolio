const links: [string, string][] = [
  ["À propos", "#apropos"],
  ["Compétences", "#competences"],
  ["Parcours", "#parcours"],
  ["Expérience", "#experience"],
  ["Projets", "#projets"],
  ["Passe-temps", "#passe-temps"],
  ["Contact", "#contact"],
];

export default function Nav() {
  return (
    <header className="nav">
      <nav className="navin">
        <a href="#accueil" className="logo">JB<span className="lime">.</span></a>
        <ul>
          {links.map(([label, href]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
