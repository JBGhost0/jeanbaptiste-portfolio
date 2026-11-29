"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type ModeCtx = { simple: boolean; toggle: () => void };
const Ctx = createContext<ModeCtx>({ simple: false, toggle: () => {} });
export const useMode = () => useContext(Ctx);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [simple, setSimple] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("simple"); } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSimple(saved ? saved === "1" : reduced);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.simple = String(simple);
  }, [simple]);

  const toggle = () => {
    const next = !simple;
    setSimple(next);
    try { localStorage.setItem("simple", next ? "1" : "0"); } catch {}
  };

  return <Ctx.Provider value={{ simple, toggle }}>{children}</Ctx.Provider>;
}

export function ModeButton() {
  const { simple, toggle } = useMode();
  return (
    <button className="mode" onClick={toggle} aria-pressed={simple}>
      <span className="dot" />
      {simple ? "Mode animé" : "Lecture simple"}
    </button>
  );
}
