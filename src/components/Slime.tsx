// Réseau de filaments de slime. À placer dans un parent « relative ».
const NET = [
  "M4 6 C20 2 40 8 58 3 S92 6 96 10 C99 30 94 45 97 62 S95 90 92 95 C70 99 50 93 30 97 S6 95 4 90 C1 70 6 52 3 36 S3 15 4 6Z",
  "M4 6 C25 30 40 35 58 50 S85 80 92 95",
  "M96 10 C75 25 60 40 50 52 S25 80 4 90",
  "M58 3 C55 25 62 40 50 52 S45 80 30 97",
  "M3 36 C30 40 45 45 50 52 S80 55 97 62",
];

export default function Slime({ inset = -14, className = "" }: { inset?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      className={`slime pointer-events-none absolute ${className}`}
      style={{
        left: inset,
        top: inset,
        width: `calc(100% - ${inset * 2}px)`,
        height: `calc(100% - ${inset * 2}px)`,
      }}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {["s-shadow", "s-body", "s-hi"].map((c) => (
        <g key={c} className={c}>
          {NET.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      ))}
    </svg>
  );
}