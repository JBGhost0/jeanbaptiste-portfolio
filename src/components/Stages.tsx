import type { CSSProperties } from "react";

// Positions déterministes (pas d'aléatoire : compatible avec l'export statique)
const spread = (n: number, seed = 0) =>
  Array.from({ length: n }, (_, i) => {
    const k = i + seed;
    return {
      x: (k * 37 + 11) % 88, y: (k * 53 + 7) % 80, s: 22 + ((k * 17) % 28),
      d: 6 + (k % 5), dl: -(k * 1.3), r: ((k * 47) % 60) - 30, fx: k % 2 ? 14 : -14,
    };
  });

const vars = (f: ReturnType<typeof spread>[number]) =>
  ({ "--d": `${f.d}s`, "--dl": `${f.dl}s`, "--r": `${f.r}deg`, "--fx": `${f.fx}px` }) as CSSProperties;

function Pad() {
  return (
    <svg viewBox="0 0 64 40" fill="currentColor">
      <path d="M14 6h36c6 0 10 6 12 16l2 10c1 5-3 8-7 7-4-1-6-4-9-7H16c-3 3-5 6-9 7-4 1-8-2-7-7l2-10C4 12 8 6 14 6z" />
      <path d="M16 15v8M12 19h8" strokeWidth="3" fill="none" stroke="#0e1210" />
      <circle cx="44" cy="16" r="2.6" fill="#0e1210" />
      <circle cx="50" cy="22" r="2.6" fill="#0e1210" />
    </svg>
  );
}
function Headset() {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor">
      <path d="M8 28v-4a16 16 0 0 1 32 0v4" fill="none" strokeWidth="4" stroke="currentColor" />
      <rect x="4" y="26" width="9" height="14" rx="4" />
      <rect x="35" y="26" width="9" height="14" rx="4" />
    </svg>
  );
}
const INV = ["00100000100", "00010001000", "00111111100", "01101110110", "11111111111", "10111111101", "10100000101", "00011011000"];
function Invader() {
  return (
    <svg viewBox="0 0 11 8" fill="currentColor">
      {INV.flatMap((row, y) =>
        row.split("").map((c, x) => (c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null))
      )}
    </svg>
  );
}
function Pixel() {
  return <svg viewBox="0 0 1 1" fill="currentColor"><rect width="1" height="1" /></svg>;
}
const ICONS = [Pad, Headset, Invader, Pixel];

export function GamingStage() {
  return (
    <>
      {spread(9, 3).map((f, i) => {
        const Icon = ICONS[i % 4];
        return (
          <div
            key={i}
            className="floaty"
            style={{
              ...vars(f),
              left: `${f.x}%`, top: `${f.y * 0.6}%`,
              width: i % 4 === 3 ? 12 : 26 + f.s * 0.4,
              color: i % 2 ? "#ffffff" : "#b6ff1a",
            }}
          >
            <Icon />
          </div>
        );
      })}
    </>
  );
}

const FORMULAS = ["E = mc²", "ψ", "H₂O", "ΔxΔp ≥ ħ/2", "C₆H₁₂O₆", "ATGC", "e⁻", "λ"];
export function ScienceStage() {
  const orbit = "M-64 0a64 24 0 1 0 128 0a64 24 0 1 0 -128 0";
  return (
    <>
      {spread(FORMULAS.length, 5).map((f, i) => (
        <span
          key={i}
          className="floaty formula"
          style={{ ...vars(f), left: `${f.x}%`, top: `${f.y * 0.7}%`, fontSize: 12 + (i % 3) * 4 }}
        >
          {FORMULAS[i]}
        </span>
      ))}
      <svg viewBox="-80 -80 160 160" className="atom">
        {[0, 60, 120].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d={orbit} fill="none" strokeWidth="1.4" stroke="#0e1210" opacity="0.45" />
            <circle r="4.5" fill="#0e1210">
              <animateMotion dur={`${3 + a / 60}s`} repeatCount="indefinite" path={orbit} />
            </circle>
          </g>
        ))}
        <circle r="11" fill="#b6ff1a" stroke="#0e1210" strokeWidth="1.8" />
      </svg>
    </>
  );
}

export function AstroStage() {
  return (
    <>
      {spread(18, 2).map((f, i) => (
        <span key={i} className="star twinkle" style={{ left: `${f.x}%`, top: `${f.y * 0.95}%`, "--dl": `${f.dl}s` } as CSSProperties} />
      ))}
      <div className="planet" />
      <div className="shoot" />
    </>
  );
}

export function WildStage() {
  const blades = Array.from({ length: 60 }, (_, i) => ({
    l: i * 1.7 + ((i * 7) % 5) * 0.3, h: 36 + ((i * 29) % 56), d: 3.2 + (i % 5) * 0.5,
    dl: -(i % 7) * 0.6, front: i % 3 === 0,
  }));
  return (
    <>
      <div className="sun" />
      {[0, 1].map((b) => (
        <svg key={b} className="bird" width="26" height="11" viewBox="0 0 28 12" style={{ top: `${16 + b * 14}%`, animationDelay: `${-b * 11}s` }}>
          <path d="M1 8Q7 0 14 7Q21 0 27 8" fill="none" strokeWidth="1.6" stroke="#0e1210" />
        </svg>
      ))}
      {blades.map((b, i) => (
        <div
          key={i}
          className="blade"
          style={{ left: `${b.l}%`, height: b.h, width: b.front ? 5 : 3, opacity: b.front ? 0.95 : 0.55, "--d": `${b.d}s`, "--dl": `${b.dl}s` } as CSSProperties}
        />
      ))}
    </>
  );
}
