"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// Une tuile du bento. `span` = largeur (s4, s6, s8...), `v` = variante de couleur.
export function Tile({
  children, span = "s4", v = "", className = "", delay = 0,
}: { children: ReactNode; span?: string; v?: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`tile ${span} ${v} ${className} ${seen ? "in" : ""}`}
      style={{ "--d": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
