"use client";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { useMode } from "./Mode";

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

function webglOk() {
  try {
    const c = document.createElement("canvas");
    const o = { failIfMajorPerformanceCaveat: true };
    const gl = (c.getContext("webgl2", o) || c.getContext("webgl", o)) as WebGLRenderingContext | null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch { return false; }
}

// La scène 3D n'existe que si WebGL est disponible, visible à l'écran, et hors lecture simple.
export function Safe3D({
  children, className = "", fallback = null,
}: { children: ReactNode; className?: string; fallback?: ReactNode }) {
  const { simple } = useMode();
  const ref = useRef<HTMLDivElement>(null);
  const [ok, setOk] = useState(false);
  const [vis, setVis] = useState(false);

  useEffect(() => { setOk(webglOk()); }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { rootMargin: "150px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`scene3d ${className}`}>
      {ok && vis && !simple ? <Boundary>{children}</Boundary> : fallback}
    </div>
  );
}
