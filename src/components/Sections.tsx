import type { ReactNode } from "react";
import { content } from "@/data/content";
import ContactForm from "./ContactForm";

const { about, skills, journey, experiences, projects, gallery, hobbies, contact } = content;

function Section({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="sec">
      <header className="sechead">
        <span className="num">{n}</span>
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  );
}

export function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="herocopy">
        <p className="label">Portfolio</p>
        <h1>Jean-Baptiste Mahougnon DADA</h1>
        <p className="role">{about.lead}</p>
        <div className="actions">
          <a href="#projets" className="btn primary">Voir mes projets</a>
          <a href="#contact" className="btn">Me contacter</a>
        </div>
      </div>
      <dl className="facts">
        <div><dt>Localisation</dt><dd>Bénin</dd></div>
        <div><dt>E-mail</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
        <div><dt>GitHub</dt><dd><a href={contact.github} target="_blank" rel="noopener noreferrer">JBGhost0</a></dd></div>
      </dl>
    </section>
  );
}

export function Profile() {
  return (
    <Section id="profil" n="01" title="Profil">
      <div className="profile">
        <div>
          <p className="lead">{about.lead}</p>
          <p className="muted">{about.more}</p>
        </div>
        <figure className="photo">
          <span>JB</span>
          <figcaption>photo à venir</figcaption>
        </figure>
      </div>
    </Section>
  );
}

function SkillCol({ title, groups }: { title: string; groups: (typeof skills.agro) }) {
  return (
    <div>
      <h3 className="coltitle">{title}</h3>
      <div className="stack">
        {groups.map((g, i) => (
          <article key={`${g.name}-${i}`} className="box">
            <h4>{g.name}</h4>
            <p className="muted small">{g.summary}</p>
            <dl className="items">
              {g.items.map((it, k) => (
                <div key={`${it.name}-${k}`}>
                  <dt>{it.name}</dt>
                  <dd>{it.text}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <Section id="competences" n="02" title="Double compétence">
      <div className="twocol">
        <SkillCol title="Agronomie" groups={skills.agro} />
        <SkillCol title="Développement" groups={skills.dev} />
      </div>
    </Section>
  );
}

export function Journey() {
  return (
    <Section id="parcours" n="03" title="Parcours">
      <ol className="timeline">
        {journey.map((j, i) => (
          <li key={`${j.title}-${i}`}>
            <span className="tag">{j.tag}</span>
            <h3>{j.title}</h3>
            <p className="muted">{j.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" n="04" title="Expérience">
      <div className="rows">
        {experiences.map((e, i) => (
          <article key={`${e.org}-${i}`} className="row">
            <div>
              <h3>{e.title}</h3>
              <p className="muted small">{e.org}</p>
            </div>
            <ul className="points">
              {e.points.map((p, k) => <li key={`${p}-${k}`}>{p}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projets" n="05" title="Projets">
      <div className="cards">
        {projects.map((p, i) => (
          <article key={`${p.title}-${i}`} className="box project">
            <p className="tag">{p.tag}</p>
            <h3>{p.title}</h3>
            <p className="muted">{p.text}</p>
            <ul className="techs">
              {p.tech.map((t, k) => <li key={`${t}-${k}`}>{t}</li>)}
            </ul>
            {p.links.length > 0 && (
              <div className="plinks">
                {p.links.map((l, k) => (
                  <a key={`${l.href}-${k}`} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
                ))}
                <span className="tiny">Code disponible sur demande</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Gallery() {
  return (
    <Section id="realisations" n="06" title="Réalisations">
      <div className="gallery">
        {gallery.map((g, i) => (
          <figure key={`${g.title}-${i}`}>
            <div className="shot">
              {g.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={g.image} alt={g.title} loading="lazy" />
              ) : (
                <span className="tiny">photo à venir</span>
              )}
            </div>
            <figcaption>{g.title}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

export function Hobbies() {
  return (
    <Section id="passe-temps" n="07" title="Passe-temps">
      <div className="hobbies">
        {hobbies.map((h, i) => (
          <article key={`${h.id}-${i}`} className="box">
            <h3>{h.label}</h3>
            <p className="muted">{h.text}</p>
            <ul className="items plain">
              {h.points.map((p, k) => (
                <li key={`${p.title}-${k}`}><b>{p.title}</b><span>{p.text}</span></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" n="08" title="Contact">
      <div className="twocol">
        <div>
          <p className="lead">Un projet, une idée, une question ? Écrivez-moi.</p>
          <ul className="contactlist">
            <li><span>E-mail</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            {contact.whatsapp.map((w, k) => (
              <li key={`${w.href}-${k}`}><span>WhatsApp</span><a href={w.href} target="_blank" rel="noopener noreferrer">{w.label}</a></li>
            ))}
            <li><span>GitHub</span><a href={contact.github} target="_blank" rel="noopener noreferrer">JBGhost0</a></li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
