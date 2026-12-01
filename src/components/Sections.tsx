"use client";
import { useEffect, useRef, useState, type ReactNode, type PointerEvent as RPointerEvent } from "react";
import dynamic from "next/dynamic";
import Reveal, { Words, ScrambleTitle } from "./Reveal";
import Safe3D from "./Safe3D";
import { useReading } from "./ReadingMode";
import { content } from "@/data/content";

const MoleculeScene = dynamic(() => import("./MoleculeScene"), { ssr: false });

const { about, skills, journey, experiences, projects, gallery, hobbies, contact } = content;

type Group = { name: string; summary: string; items: { name: string; text: string }[] };

function Section({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="sec">
      <Reveal v="blur">
        <p className="eyebrow">{n} / {title.toUpperCase()}</p>
      </Reveal>
      <h2 className="h2">
        <span className="chrome"><ScrambleTitle text={title} /></span>
        <span className="lime">.</span>
      </h2>
      <div className="secbody">{children}</div>
    </section>
  );
}

/* 01 — À PROPOS */
export function About() {
  const { simple } = useReading();
  return (
    <Section id="apropos" n="01" title="À propos">
      <div className={simple ? "about simple" : "about"}>
        <Reveal v="left">
          <div className="photo">
            <div className="morph glass photoin"><span className="lime">JB</span></div>
            <div className="morph photoring" />
            <p className="mono muted photonote">photo à venir</p>
          </div>
        </Reveal>
        <div>
          <Words text={about.lead} className="aboutlead" />
          <Reveal delay={0.2}><p className="muted aboutmore">{about.more}</p></Reveal>
          <div className="chips">
            {about.chips.map((c, i) => (
              <Reveal key={`${c}-${i}`} v="scale" delay={0.3 + i * 0.1}>
                <span className="glass chip">{c}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* 02 — DOUBLE COMPÉTENCE : liaisons chimiques 3D */
type Sel = { side: "agro" | "dev"; i: number } | null;

function SkillPicker({
  side, title, groups, sel, onSel,
}: { side: "agro" | "dev"; title: string; groups: Group[]; sel: Sel; onSel: (s: Sel) => void }) {
  const color = side === "agro" ? "lime" : "amber";
  return (
    <div>
      <h3 className={`coltitle ${color}`}>{title}</h3>
      <div className="skilllist">
        {groups.map((g, i) => {
          const on = sel?.side === side && sel.i === i;
          return (
            <Reveal key={`${g.name}-${i}`} v={side === "agro" ? "left" : "right"} delay={i * 0.06}>
              <button
                onClick={() => onSel(on ? null : { side, i })}
                aria-pressed={on}
                className={`glass glass-hover skillbtn ${on ? `on ${color}bg` : ""}`}
              >
                <span className="mono muted">0{i + 1}</span>
                <span className="grow">
                  <b>{g.name}</b>
                  <small>{g.summary}</small>
                </span>
                <span className={`arr ${color}`}>→</span>
              </button>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

export function Skills() {
  const { simple } = useReading();
  const [sel, setSel] = useState<Sel>(null);
  const group = sel ? skills[sel.side][sel.i] : null;
  const branch =
    sel && group
      ? { side: (sel.side === "agro" ? -1 : 1) as 1 | -1, count: group.items.length, id: `${sel.side}${sel.i}` }
      : null;
  const accent = sel?.side === "dev" ? "amber" : "lime";

  const cols: [string, string, Group[]][] = [
    ["Agro", "lime", skills.agro],
    ["Dev", "amber", skills.dev],
  ];

  return (
    <Section id="competences" n="02" title="Double compétence">
      {simple ? (
        <div className="simplecols">
          {cols.map(([t, c, gs]) => (
            <div key={t}>
              <h3 className={`coltitle ${c}`}>{t}</h3>
              <div className="cards3">
                {gs.map((g, i) => (
                  <Reveal key={`${g.name}-${i}`} delay={i * 0.05}>
                    <div className="glass card">
                      <h4>{g.name}</h4>
                      <p className="muted small">{g.summary}</p>
                      <ul className="bul">
                        {g.items.map((it, k) => (
                          <li key={`${it.name}-${k}`}>
                            <span className={c}>•</span> <b>{it.name}</b> <span className="muted">: {it.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="skillgrid">
          <SkillPicker side="agro" title="Agro" groups={skills.agro} sel={sel} onSel={setSel} />

          <div className="molcol">
            <Safe3D className="molbox" fallback={<div className="morph glass molfallback" />}>
              <MoleculeScene branch={branch} />
            </Safe3D>
            <div key={sel ? `${sel.side}${sel.i}` : "none"} className="rise glass detailbox" aria-live="polite">
              {group ? (
                <>
                  <p className={`mono ${accent}`} style={{ letterSpacing: "0.15em" }}>{group.name.toUpperCase()}</p>
                  <ul className="detaillist">
                    {group.items.map((it, k) => (
                      <li key={`${it.name}-${k}`}>
                        <span className={`mono ${accent}`}>{k + 1}</span>
                        <span>
                          <b>{it.name}</b>
                          <small className="muted">{it.text}</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="muted small">
                  Cliquez sur une compétence : une liaison se forme depuis la molécule et fait apparaître les sous-compétences.
                </p>
              )}
            </div>
          </div>

          <SkillPicker side="dev" title="Dev" groups={skills.dev} sel={sel} onSel={setSel} />
        </div>
      )}
    </Section>
  );
}

/* 03 — PARCOURS */
export function Journey() {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const { simple } = useReading();

  useEffect(() => {
    if (simple) return;
    const set = (v: number) => { if (line.current) line.current.style.height = `${v * 100}%`; };
    let raf = 0;
    const upd = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = box.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        set(Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height)));
      });
    };
    upd();
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", upd);
      window.removeEventListener("resize", upd);
    };
  }, [simple]);

  return (
    <Section id="parcours" n="03" title="Parcours">
      <div ref={box} className={simple ? "tl simple" : "tl"}>
        <div className="tlbase" />
        <div ref={line} className="tlfill" style={{ height: simple ? "100%" : 0 }} />
        <ul>
          {journey.map((j, i) => {
            const left = i % 2 === 0;
            return (
              <li key={`${j.title}-${i}`} className={`tli ${left ? "l" : "r"}`}>
                <span className="tldot" />
                <Reveal v={simple ? "up" : left ? "left" : "right"} delay={simple ? i * 0.03 : 0}>
                  <div className="glass card">
                    <p className="mono amber small">{j.tag.toUpperCase()}</p>
                    <h3>{j.title}</h3>
                    <p className="muted small">{j.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

/* 04 — EXPÉRIENCE */
function ExpRow({ e, i }: { e: (typeof experiences)[number]; i: number }) {
  const { simple } = useReading();
  const [open, setOpen] = useState(i === 0);
  const o = open || simple;
  return (
    <Reveal v={i % 2 ? "right" : "left"}>
      <div className="glass exp">
        <button onClick={() => setOpen(!open)} aria-expanded={o} className="exphead">
          <span className="mono lime">0{i + 1}</span>
          <span className="grow">
            <b>{e.title}</b>
            <small className="muted">{e.org}</small>
          </span>
          {!simple && <span className={`plus lime ${o ? "open" : ""}`}>+</span>}
        </button>
        <div className="expbody" style={{ gridTemplateRows: o ? "1fr" : "0fr" }}>
          <div>
            <ul className="exppts muted">
              {e.points.map((p, k) => <li key={`${p}-${k}`}>→ {p}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Experience() {
  const { simple } = useReading();
  return (
    <Section id="experience" n="04" title="Expérience">
      <div className={simple ? "explist two" : "explist"}>
        {experiences.map((e, i) => <ExpRow key={`${e.org}-${i}`} e={e} i={i} />)}
      </div>
    </Section>
  );
}

/* 05 — PROJETS */
function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { simple } = useReading();
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || simple || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.02)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt glass ${className}`}>
      {children}
    </div>
  );
}

export function Projects() {
  const { simple } = useReading();
  return (
    <Section id="projets" n="05" title="Projets">
      <div className={simple ? "projgrid simple" : "projgrid"}>
        {projects.map((p, i) => (
          <Reveal key={`${p.title}-${i}`} v={simple ? "up" : "scale"} delay={i * 0.1} className={!simple && i === 0 ? "projmain" : ""}>
            <Tilt className={!simple && i === 0 ? "proj main" : "proj"}>
              <div>
                <p className="mono amber small" style={{ letterSpacing: "0.12em" }}>{p.tag.toUpperCase()}</p>
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
                <div className="chips tight">
                  {p.tech.map((t, k) => <span key={`${t}-${k}`} className="techchip">{t}</span>)}
                </div>
              </div>
              <div className="projlinks">
                {p.links.map((l, k) => (
                  <a key={`${l.href}-${k}`} href={l.href} target="_blank" rel="noopener noreferrer" className="liquid-btn">
                    {l.label} ↗
                  </a>
                ))}
                {p.links.length > 0 && <span className="mono muted small">code disponible sur demande</span>}
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* 06 — RÉALISATIONS */
export function Gallery() {
  const { simple } = useReading();
  return (
    <Section id="realisations" n="06" title="Réalisations">
      <div className={simple ? "galgrid" : "galrow"}>
        {gallery.map((g, i) => (
          <Reveal key={`${g.title}-${i}`} v="scale" delay={i * 0.08} className="galitem">
            <div className="glass galcard">
              {g.image ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.image} alt={g.title} loading="lazy" />
                  <div className="galshade" />
                </>
              ) : (
                <div className="galglow" style={{ background: `radial-gradient(circle at ${30 + i * 15}% 20%, ${i % 2 ? "rgba(255,181,71,.35)" : "rgba(182,255,60,.3)"}, transparent 60%)` }} />
              )}
              {!g.image && <p className="mono muted small gallabel">photo à venir</p>}
              <p className={`galtitle ${g.image ? "onimg" : ""}`}>{g.title}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* 07 — PASSE-TEMPS (sans animation décorative) */
export function Hobbies() {
  const { simple } = useReading();
  const [i, setI] = useState(0);
  const h = hobbies[Math.min(i, hobbies.length - 1)];

  return (
    <Section id="passe-temps" n="07" title="Passe-temps">
      {simple ? (
        <div className="cards2">
          {hobbies.map((x, k) => (
            <Reveal key={`${x.id}-${k}`} delay={k * 0.08}>
              <div className="glass card">
                <p className="mono lime small" style={{ letterSpacing: "0.12em" }}>0{k + 1} · {x.label.toUpperCase()}</p>
                <p className="muted" style={{ marginTop: 12 }}>{x.text}</p>
                <ul className="bul">
                  {x.points.map((p, j) => <li key={`${p.title}-${j}`}><span className="lime">•</span> {p.title}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <>
          <div role="tablist" className="tabs">
            {hobbies.map((x, k) => (
              <button key={`${x.id}-${k}`} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`tab ${k === i ? "on" : ""}`}>
                {x.label}
              </button>
            ))}
          </div>
          <div key={h.id} className="hobbygrid">
            <div className="rise glass hobbymain">
              <p className="mono lime" style={{ letterSpacing: "0.15em" }}>{h.label.toUpperCase()}</p>
              <p className="hobbytext">{h.text}</p>
            </div>
            <div className="hobbypts">
              {h.points.map((p, k) => (
                <div key={`${p.title}-${k}`} className="rise glass card" style={{ animationDelay: `${0.15 + k * 0.12}s` }}>
                  <p className="mono amber small">0{k + 1}</p>
                  <h4>{p.title}</h4>
                  <p className="muted small">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </Section>
  );
}

/* 08 — CONTACT */
export function Contact() {
  const { simple } = useReading();
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Contact depuis le portfolio")}&body=${encodeURIComponent(body)}`;
  };
  return (
    <Section id="contact" n="08" title="Contact">
      <div className={simple ? "contactgrid simple" : "contactgrid"}>
        <div>
          <Words text="Un projet, une idée, une question ? Écrivez-moi." className="contactlead" />
          <div className="contactlinks">
            <a className="liquid-btn lime-line" href={`mailto:${contact.email}`}>{contact.email}</a>
            {contact.whatsapp.map((w, k) => (
              <a key={`${w.href}-${k}`} className="liquid-btn" href={w.href} target="_blank" rel="noopener noreferrer">WhatsApp {w.label}</a>
            ))}
            <a className="liquid-btn" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub JBGhost0</a>
          </div>
        </div>
        <Reveal v="right">
          <form onSubmit={send} className="glass form">
            <input name="name" required placeholder="Votre nom" autoComplete="name" />
            <input name="email" type="email" required placeholder="Votre e-mail" autoComplete="email" />
            <textarea name="message" required rows={5} placeholder="Votre message" />
            <button className="liquid-btn full" type="submit">Envoyer</button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
