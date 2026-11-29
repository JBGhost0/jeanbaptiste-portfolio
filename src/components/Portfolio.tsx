"use client";
import { useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { ModeProvider, ModeButton } from "./Mode";
import { Tile } from "./Tile";
import { Safe3D } from "./Safe3D";
import { GamingStage, ScienceStage, AstroStage, WildStage } from "./Stages";
import { content } from "@/data/content";

const HelixScene = dynamic(() => import("./HelixScene"), { ssr: false });
const MoleculeScene = dynamic(() => import("./MoleculeScene"), { ssr: false });

const { about, skills, journey, experiences, projects, gallery, hobbies, contact } = content;

const NAV: [string, string][] = [
  ["À propos", "#apropos"],
  ["Compétences", "#competences"],
  ["Parcours", "#parcours"],
  ["Expérience", "#experience"],
  ["Projets", "#projets"],
  ["Passe-temps", "#passe-temps"],
  ["Contact", "#contact"],
];

// Largeurs et couleurs en rotation : c'est ce qui fait le « bento »
const VARIANTS = ["", "t-acid", "t-chrome", "t-sky", ""];
const J_SPAN = ["s8", "s4", "s4", "s4", "s4", "s4", "s8", "s6", "s6"];
const E_SPAN = ["s7", "s5", "s4", "s4", "s4"];
const G_SPAN = ["s4", "s4", "s4", "s6", "s6"];
const H_SPAN = ["s7", "s5", "s5", "s7"];
const H_VAR: Record<string, string> = { science: "t-sky", astro: "t-dark", gaming: "t-dark", docs: "t-warm" };

function Nav() {
  return (
    <header className="nav">
      <nav className="navbox">
        <a href="#accueil" className="brand"><span className="spark" />JB</a>
        <ul>
          {NAV.map(([l, h]) => (
            <li key={h}><a href={h}>{l}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="sec wrap">
      <h2>{title}<span className="spark" /></h2>
      {intro && <p className="intro muted">{intro}</p>}
      <div className="bento">{children}</div>
    </section>
  );
}

function Hero() {
  const track = "AGRONOMIE ✦ CODE ✦ SCIENCE ✦ GAMING ✦ NUTRITION ✦ 3D ✦ ";
  return (
    <section id="accueil" className="wrap hero">
      <div className="bento">
        <Tile span="s8 r2" v="t-chrome" className="heroMain">
          <span className="spark deco" style={{ right: 26, top: 26, fontSize: 38 }} />
          <span className="spark deco" style={{ right: 78, top: 70, fontSize: 16, animationDelay: ".7s" }} />
          <p className="tag">Agronomie × Code</p>
          <h1>
            Jean-Baptiste <span className="hl">Mahougnon</span> DADA
          </h1>
          <p className="lead">
            Technicien agronome en nutrition et transformation alimentaire, et développeur. Là où la terre rencontre le code.
          </p>
          <div className="row">
            <a className="btn acid" href="#projets">Voir mes projets</a>
            <a className="btn" href="#contact">Me contacter</a>
          </div>
        </Tile>

        <Tile span="s4 r2" v="t-dark" className="pad0 only-anim" delay={0.1}>
          <Safe3D className="fill" fallback={<div className="orb" />}>
            <HelixScene />
          </Safe3D>
          <p className="cap deco" style={{ left: 18, bottom: 14 }}>Bougez la souris, touchez la molécule</p>
        </Tile>

        {about.stats.map((s, i) => (
          <Tile key={s.small} span="s4 m4" v={["t-acid", "", "t-sky"][i % 3]} delay={0.1 + i * 0.08} className="stat">
            <b>{s.big}</b>
            <span>{s.small}</span>
          </Tile>
        ))}

        <Tile span="s12" v="t-acid" className="marquee only-anim">
          <div className="track">
            <span>{track.repeat(3)}</span>
            <span aria-hidden>{track.repeat(3)}</span>
          </div>
        </Tile>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="apropos" title="À propos">
      <Tile span="s7" className="about">
        <p className="big">{about.lead}</p>
        <p className="muted">{about.more}</p>
      </Tile>
      <Tile span="s5" v="t-acid" className="photo" delay={0.1}>
        <span className="spark deco" style={{ right: 22, top: 20, fontSize: 30 }} />
        <span className="initials">JB</span>
        <span className="tiny">photo à venir</span>
      </Tile>
    </Section>
  );
}

type Group = { name: string; summary: string; items: { name: string; text: string }[] };
type Sel = { side: "agro" | "dev"; i: number } | null;

function SkillCol({
  side, title, groups, sel, onSel,
}: { side: "agro" | "dev"; title: string; groups: Group[]; sel: Sel; onSel: (s: Sel) => void }) {
  return (
    <Tile span="s4" v={side === "agro" ? "" : "t-chrome"} delay={side === "agro" ? 0 : 0.1}>
      <h3 className="coltitle">{title}</h3>
      {groups.map((g, i) => {
        const on = sel?.side === side && sel.i === i;
        return (
          <div key={`${g.name}-${i}`}>
            <button className="skill" aria-pressed={on} onClick={() => onSel(on ? null : { side, i })}>
              <span className="grow">
                <b>{g.name}</b>
                <small>{g.summary}</small>
              </span>
              <span className="arr">{on ? "−" : "+"}</span>
            </button>
            <ul className="skill-sub">
              {g.items.map((it, k) => (
                <li key={`${it.name}-${k}`}><b>{it.name}</b> : {it.text}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </Tile>
  );
}

function Skills() {
  const [sel, setSel] = useState<Sel>(null);
  const group = sel ? skills[sel.side][sel.i] : null;
  const branch =
    sel && group
      ? { side: (sel.side === "agro" ? -1 : 1) as 1 | -1, count: group.items.length, id: `${sel.side}${sel.i}` }
      : null;

  return (
    <Section id="competences" title="Double compétence" intro="Choisis une compétence : une liaison se forme depuis la molécule et révèle le détail.">
      <SkillCol side="agro" title="Agro" groups={skills.agro} sel={sel} onSel={setSel} />

      <Tile span="s4" v="t-dark" className="mol pad0 only-anim" delay={0.05}>
        <Safe3D className="fill" fallback={<div className="orb" />}>
          <MoleculeScene branch={branch} />
        </Safe3D>
      </Tile>

      <SkillCol side="dev" title="Dev" groups={skills.dev} sel={sel} onSel={setSel} />

      <Tile span="s12" v="t-sky" className="detail only-anim">
        {group ? (
          <div key={`${sel?.side}${sel?.i}`}>
            <h3>{group.name}</h3>
            <div className="subs">
              {group.items.map((it, k) => (
                <div key={`${it.name}-${k}`} className="sub" style={{ animationDelay: `${0.25 + k * 0.15}s` }}>
                  <b>{it.name}</b>
                  <p>{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="muted">Aucune compétence sélectionnée.</p>
        )}
      </Tile>
    </Section>
  );
}

function Journey() {
  return (
    <Section id="parcours" title="Parcours">
      {journey.map((j, i) => (
        <Tile key={`${j.title}-${i}`} span={J_SPAN[i % J_SPAN.length]} v={VARIANTS[i % VARIANTS.length]} className="step" delay={(i % 3) * 0.07}>
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          <span className="chip">{j.tag}</span>
          <h3>{j.title}</h3>
          <p className="muted">{j.text}</p>
        </Tile>
      ))}
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Expérience">
      {experiences.map((e, i) => (
        <Tile key={`${e.org}-${i}`} span={E_SPAN[i % E_SPAN.length]} v={VARIANTS[(i + 2) % VARIANTS.length]} delay={(i % 3) * 0.07}>
          <span className="chip">{e.org}</span>
          <h3>{e.title}</h3>
          <ul className="points">
            {e.points.map((p, k) => <li key={`${p}-${k}`}>{p}</li>)}
          </ul>
        </Tile>
      ))}
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projets" title="Projets">
      {projects.map((p, i) => (
        <Tile key={`${p.title}-${i}`} span={i === 0 ? "s8 r2" : "s4"} v={["t-acid", "t-chrome", "t-sky"][i % 3]} className={i === 0 ? "proj main" : "proj"} delay={i * 0.08}>
          {i === 0 && <span className="spark deco" style={{ right: 24, top: 22, fontSize: 34 }} />}
          <span className="tag">{p.tag}</span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          <div className="chips">{p.tech.map((t, k) => <span key={`${t}-${k}`} className="chip">{t}</span>)}</div>
          {p.links.length > 0 && (
            <div className="row">
              {p.links.map((l, k) => (
                <a key={`${l.href}-${k}`} className="btn" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
              ))}
            </div>
          )}
          {p.links.length > 0 && <p className="tiny">Code disponible sur demande</p>}
        </Tile>
      ))}
    </Section>
  );
}

function Gallery() {
  return (
    <Section id="realisations" title="Réalisations">
      {gallery.map((g, i) => (
        <Tile key={`${g.title}-${i}`} span={G_SPAN[i % G_SPAN.length]} v={VARIANTS[(i + 1) % VARIANTS.length]} className="gal" delay={(i % 3) * 0.07}>
          <div className="shot">
            {g.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={g.image} alt={g.title} loading="lazy" />
            ) : (
              <span className="tiny">photo à venir</span>
            )}
          </div>
          <h3>{g.title}</h3>
        </Tile>
      ))}
    </Section>
  );
}

const STAGES: Record<string, ReactNode> = {
  gaming: <GamingStage />,
  science: <ScienceStage />,
  astro: <AstroStage />,
  docs: <WildStage />,
};

function Hobbies() {
  return (
    <Section id="passe-temps" title="Passe-temps">
      {hobbies.map((h, i) => (
        <Tile key={`${h.id}-${i}`} span={H_SPAN[i % H_SPAN.length]} v={H_VAR[h.id] ?? ""} className="hobby" delay={(i % 2) * 0.08}>
          <div className={`stage only-anim st-${h.id}`}>{STAGES[h.id]}</div>
          <h3>{h.label}</h3>
          <p className="hobby-text">{h.text}</p>
          <ul className="pts">
            {h.points.map((p, k) => (
              <li key={`${p.title}-${k}`}><b>{p.title}</b><span>{p.text}</span></li>
            ))}
          </ul>
        </Tile>
      ))}
    </Section>
  );
}

function Contact() {
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Contact depuis le portfolio")}&body=${encodeURIComponent(body)}`;
  };
  return (
    <Section id="contact" title="Contact">
      <Tile span="s7" v="t-acid" className="contactMain">
        <span className="spark deco" style={{ right: 24, top: 22, fontSize: 32 }} />
        <p className="big">Un projet, une idée, une question ? Écrivez-moi.</p>
        <div className="row">
          <a className="btn" href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        <div className="row">
          {contact.whatsapp.map((w, k) => (
            <a key={`${w.href}-${k}`} className="btn" href={w.href} target="_blank" rel="noopener noreferrer">WhatsApp {w.label}</a>
          ))}
          <a className="btn" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub JBGhost0</a>
        </div>
      </Tile>
      <Tile span="s5" v="t-chrome" delay={0.1}>
        <form onSubmit={send} className="form">
          <input name="name" required placeholder="Votre nom" autoComplete="name" />
          <input name="email" type="email" required placeholder="Votre e-mail" autoComplete="email" />
          <textarea name="message" required rows={4} placeholder="Votre message" />
          <button className="btn acid" type="submit">Envoyer</button>
        </form>
      </Tile>
    </Section>
  );
}

export default function Portfolio() {
  return (
    <ModeProvider>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Experience />
        <Projects />
        <Gallery />
        <Hobbies />
        <Contact />
      </main>
      <footer className="foot">© 2026 Jean-Baptiste Mahougnon DADA</footer>
      <ModeButton />
    </ModeProvider>
  );
}
