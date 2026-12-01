"use client";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type ReadingCtx = { simple: boolean; toggle: () => void };
const Ctx = createContext<ReadingCtx>({ simple: false, toggle: () => {} });
export const useReading = () => useContext(Ctx);

// Trois couches versées l'une après l'autre. La dernière = fond du nouveau thème.
const LIQUID = {
  simple: ["#ffffff", "#c3cddb", "#eef2f7"],
  dark: ["#e2ff8f", "#b6ff3c", "#050a07"],
};
const DRIPS: [number, number, number][] = [
  [8, 16, 150], [19, 11, 230], [31, 20, 120], [44, 13, 270],
  [57, 18, 170], [69, 12, 240], [81, 22, 140], [92, 14, 200],
];

function Wave() {
  return (
    <svg viewBox="0 0 2880 80" preserveAspectRatio="none" aria-hidden>
      <path d="M0 40Q180 80 360 40T720 40T1080 40T1440 40T1800 40T2160 40T2520 40T2880 40V0H0Z" />
    </svg>
  );
}

function PourOverlay({ toSimple }: { toSimple: boolean }) {
  const colors = toSimple ? LIQUID.simple : LIQUID.dark;
  return (
    <div aria-hidden className="pourroot">
      {colors.map((c, i) => (
        <div key={c} className="pour" style={{ "--c": c, animationDelay: `${i * 0.16}s` } as CSSProperties}>
          <div className="pour-wave top"><Wave /></div>
          <div className="pour-body" />
          <div className="pour-wave bot"><Wave /></div>
          <div className="pour-drips">
            {DRIPS.filter((_, k) => k % (i + 1) === 0).map(([l, w, h], k) => (
              <span
                key={k}
                className="drip"
                style={{
                  left: `${l}%`,
                  "--w": `${w}px`,
                  "--h": `${Math.round(h * (1 - i * 0.3))}px`,
                  "--dl": `${0.25 + i * 0.16 + (k % 4) * 0.07}s`,
                } as CSSProperties}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ReadingProvider({ children }: { children: ReactNode }) {
  const [simple, setSimple] = useState(false);
  const [pour, setPour] = useState<{ to: boolean } | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("simple"); } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSimple(saved ? saved === "1" : reduced);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.simple = String(simple);
  }, [simple]);

  const apply = (next: boolean) => {
    setSimple(next);
    try { localStorage.setItem("simple", next ? "1" : "0"); } catch {}
  };

  const toggle = () => {
    if (busy.current) return;
    const next = !simple;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { apply(next); return; }
    busy.current = true;
    setPour({ to: next });
    setTimeout(() => apply(next), 1600);
    setTimeout(() => { setPour(null); busy.current = false; }, 3000);
  };

  return (
    <Ctx.Provider value={{ simple, toggle }}>
      {children}
      {pour && <PourOverlay toSimple={pour.to} />}
    </Ctx.Provider>
  );
}

export function ModeToggle() {
  const { simple, toggle } = useReading();
  return (
    <button className="glass modebtn" onClick={toggle} aria-pressed={simple}>
      <span className="dot" />
      {simple ? "Mode animé" : "Lecture simple"}
    </button>
  );
}

const DOTS = [
  [12, 22, 10], [78, 14, 14], [90, 52, 8], [30, 68, 12], [64, 82, 9], [8, 88, 11],
];

export function Ambient() {
  const { simple } = useReading();

  if (simple) {
    return (
      <div aria-hidden className="ambient">
        <div className="abs" style={{ background: "radial-gradient(ellipse at 20% 0%, #ffffff, transparent 55%), radial-gradient(ellipse at 90% 100%, #dde4ee, transparent 50%)" }} />
        <div className="liquid" style={{ width: "46vmax", height: "46vmax", left: "-12vmax", top: "8vh" }} />
        <div className="liquid" style={{ width: "40vmax", height: "40vmax", right: "-14vmax", top: "38vh", animationDelay: "-9s", animationDuration: "34s" }} />
        <div className="liquid" style={{ width: "36vmax", height: "36vmax", left: "28vw", bottom: "-22vmax", animationDelay: "-17s", animationDuration: "31s" }} />
        <div className="sheen" />
        {DOTS.map(([l, t, s], i) => (
          <span
            key={i}
            className="floaty"
            style={{
              left: `${l}%`, top: `${t}%`, width: s, height: s,
              "--d": `${8 + i}s`, "--dl": `${-i * 1.7}s`,
            } as CSSProperties}
          />
        ))}
      </div>
    );
  }

  const blob = (extra: CSSProperties): CSSProperties => ({ width: "60vw", height: "60vw", ...extra });
  return (
    <div aria-hidden className="ambient">
      <div className="abs gridbg" />
      <div className="blob" style={blob({ left: "-10%", top: "10%", background: "radial-gradient(circle,rgba(182,255,60,.14),transparent 65%)" })} />
      <div className="blob" style={blob({ right: "-15%", top: "45%", animationDelay: "-8s", background: "radial-gradient(circle,rgba(255,181,71,.10),transparent 65%)" })} />
      <div className="blob" style={blob({ left: "20%", bottom: "-25%", animationDelay: "-15s", background: "radial-gradient(circle,rgba(182,255,60,.08),transparent 65%)" })} />
    </div>
  );
}
