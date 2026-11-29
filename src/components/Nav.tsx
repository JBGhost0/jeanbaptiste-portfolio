const links = [
  ["À propos", "#apropos"],
  ["Parcours", "#parcours"],
  ["Expérience", "#experience"],
  ["Projets", "#projets"],
  ["Passe-temps", "#passe-temps"],
  ["Contact", "#contact"],
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/15 bg-bg/75 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#accueil" className="flex items-center gap-2 font-display font-bold">
          <span className="grid h-7 w-7 place-items-center rounded-md border-[1.5px] border-ink bg-acid text-sm text-black">JB</span>
        </a>
        <ul className="hidden gap-6 font-mono text-xs uppercase tracking-wider text-muted md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="transition hover:text-fg">{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}