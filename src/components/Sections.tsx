import type { ReactNode } from "react";
import { content } from "@/data/content";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";

const { profile, about, skills, journey, experiences, projects, gallery, contact } = content;

function Head({ label, title, tone = "" }: { label: string; title: string; tone?: string }) {
  return (
    <Reveal className={`head ${tone}`}>
      <p className="kicker"><span className="spark" />{label}</p>
      <h2 className="bigtitle">{title}</h2>
    </Reveal>
  );
}

function Band({ id, tone = "", children }: { id: string; tone?: string; children: ReactNode }) {
  return (
    <section id={id} className={`band ${tone}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/* ---------- Accueil ---------- */
export function Hero() {
  return (
    <section id="accueil" className="band hero">
      <div className="wrap herogrid">
        <div className="herocopy">
          <p className="kicker"><span className="spark" />Agronomie × Développement web</p>
          <h1>
            Bonjour, je suis <span className="mark">Jean-Baptiste Mahougnon DADA</span>
          </h1>
          <p className="herolead">{about.lead}</p>
          <p className="muted heromore">{about.more}</p>
          <div className="actions">
            <a href="#projets" className="btn fill">Voir mes projets</a>
            <a href="#contact" className="btn line">Me contacter</a>
          </div>
          <ul className="stats">
            <li><b>{projects.length}</b><span>projets</span></li>
            <li><b>{experiences.length}</b><span>expériences</span></li>
            <li><b>2</b><span>domaines</span></li>
          </ul>
        </div>

        <div className="herovisual" aria-hidden={profile.photo ? undefined : true}>
          <div className="blob b2" />
          <div className="blob b1">
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photo} alt="Jean-Baptiste Mahougnon DADA" />
            ) : (
              <div className="phph"><b>JB</b><span>photo à venir</span></div>
            )}
          </div>
          <span className="float f1">Agronomie</span>
          <span className="float f2">Développement web</span>
          <span className="spark star s1" />
          <span className="spark star s2" />
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const words = [...skills.agro.map((g) => g.name), ...skills.dev.map((g) => g.name), "Projets", "Terrain"];
  const run = words.map((w, i) => (
    <span key={i}>{w.toUpperCase()}<i className="spark" /></span>
  ));
  return (
    <div className="marquee" aria-hidden>
      <div className="track">
        <div>{run}</div>
        <div>{run}</div>
      </div>
    </div>
  );
}

/* ---------- Projets (mis en avant) ---------- */
function NetArt() {
  const nodes: [number, number][] = [[40, 35], [200, 30], [35, 130], [205, 135], [120, 18]];
  return (
    <svg className="netart" viewBox="0 0 240 170" aria-hidden>
      <path d="M120 85 L40 35 M120 85 L200 30 M120 85 L35 130 M120 85 L205 135 M120 85 L120 18" fill="none" stroke="currentColor" strokeWidth="2" opacity=".6" />
      {nodes.map(([x, y], i) => (
        <circle key={i} className="node" style={{ animationDelay: `${i * 0.5}s` }} cx={x} cy={y} r="11" fill="none" stroke="currentColor" strokeWidth="2.5" />
      ))}
      <circle cx="120" cy="85" r="24" fill="var(--yellow)" />
      <path d="M108 96 C108 82 118 73 134 73 C134 88 123 97 108 96 Z" fill="var(--orange)" />
    </svg>
  );
}

const TILE = ["orange", "yellow", "ink"];

export function Projects() {
  return (
    <Band id="projets" tone="paper">
      <Head label="Ce que je construis" title="Projets" />
      <div className="pgrid">
        {projects.map((p, i) => (
          <Reveal key={`${p.title}-${i}`} delay={i * 0.08} className={`pcell p${i + 1}`}>
            <article className={`tile ${TILE[i % TILE.length]}`}>
              <span className="tnum">{String(i + 1).padStart(2, "0")}</span>
              <p className="ttag">{p.tag}{p.status ? <em>{p.status}</em> : null}</p>
              <h3>{p.title}</h3>
              <p className="ttext">{p.text}</p>
              <ul className="techs">
                {p.tech.map((t, k) => <li key={`${t}-${k}`}>{t}</li>)}
              </ul>
              {p.links.length > 0 && (
                <div className="tlinks">
                  {p.links.map((l, k) => (
                    <a key={`${l.href}-${k}`} className="tlink" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
                  ))}
                  <span className="tiny">Code disponible sur demande</span>
                </div>
              )}
              {i === 0 && <NetArt />}
            </article>
          </Reveal>
        ))}
      </div>
    </Band>
  );
}

/* ---------- Réalisations ---------- */
export function Gallery() {
  return (
    <Band id="realisations" tone="paper">
      <Head label="Sur le terrain" title="Réalisations" />
      <div className="ggrid">
        {gallery.map((g, i) => (
          <Reveal key={`${g.title}-${i}`} delay={i * 0.1} className={`gcell g${i + 1}`}>
            <figure>
              <div className={`gshot ${TILE[i % TILE.length]}`}>
                {g.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={g.image} alt={g.title} loading="lazy" />
                ) : (
                  <span className="tiny">photo à venir</span>
                )}
              </div>
              <figcaption>{g.title}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Band>
  );
}

/* ---------- Expériences (mises en avant) ---------- */
export function Experience() {
  return (
    <Band id="experiences" tone="yellow">
      <Head label="Mon vécu professionnel" title="Expériences" />
      <div className="egrid">
        {experiences.map((e, i) => (
          <Reveal key={`${e.org}-${i}`} delay={i * 0.1}>
            <article className="ecard">
              <div className="ehead">
                <span className="enum">{String(i + 1).padStart(2, "0")}</span>
                <span className="echip">{e.kind}</span>
              </div>
              <h3>{e.title}</h3>
              <p className="eorg">{e.org}</p>
              <ul className="points">
                {e.points.map((p, k) => <li key={`${p}-${k}`}>{p}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Band>
  );
}

/* ---------- Compétences : grandes lignes ---------- */
function SkillPanel({ title, groups, tone }: { title: string; groups: (typeof skills.agro); tone: string }) {
  return (
    <article className={`spanel ${tone}`}>
      <h3 className="bigtitle small">{title}</h3>
      <div className="sgroups">
        {groups.map((g, i) => (
          <div key={`${g.name}-${i}`} className="sgroup">
            <h4>{g.name}</h4>
            <p className="ssum">{g.summary}</p>
            <ul className="pills">
              {g.items.map((it, k) => <li key={`${it}-${k}`}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}

export function Skills() {
  return (
    <Band id="competences" tone="paper">
      <Head label="Mes deux domaines" title="Compétences" />
      <div className="sgrid">
        <Reveal><SkillPanel title="Agronomie" groups={skills.agro} tone="ink" /></Reveal>
        <Reveal delay={0.1}><SkillPanel title="Développement" groups={skills.dev} tone="orange" /></Reveal>
      </div>
    </Band>
  );
}

/* ---------- Parcours : petit et discret ---------- */
export function Journey() {
  return (
    <Band id="parcours" tone="paper compact">
      <Reveal className="head small">
        <p className="kicker"><span className="spark" />En bref</p>
        <h2 className="bigtitle small">Parcours</h2>
      </Reveal>
      <Reveal>
        <ol className="jgrid">
          {journey.map((j, i) => (
            <li key={`${j.title}-${i}`}>
              <span className="jtag">{j.tag}</span>
              <b>{j.title}</b>
              <span className="jtext">{j.text}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </Band>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  return (
    <Band id="contact" tone="orange">
      <div className="cgrid">
        <Reveal>
          <p className="kicker"><span className="spark" />Travaillons ensemble</p>
          <h2 className="bigtitle">Contact</h2>
          <p className="clead">Un projet, une idée, une question ? Écrivez-moi.</p>
          <div className="clinks">
            <a className="cpill" href={`mailto:${contact.email}`}>{contact.email}</a>
            {contact.whatsapp.map((w, k) => (
              <a key={`${w.href}-${k}`} className="cpill" href={w.href} target="_blank" rel="noopener noreferrer">WhatsApp {w.label}</a>
            ))}
            <a className="cpill" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub JBGhost0</a>
          </div>
        </Reveal>
        <Reveal delay={0.1}><ContactForm /></Reveal>
      </div>
    </Band>
  );
}
