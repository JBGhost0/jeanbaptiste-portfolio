"use client";
import type { ReactNode } from "react";
import { ReadingProvider, Ambient, ModeToggle } from "./ReadingMode";
import SmoothScroll from "./SmoothScroll";
import Cursor from "./Cursor";

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <ReadingProvider>
      <Ambient />
      <SmoothScroll>{children}</SmoothScroll>
      <Cursor />
      <ModeToggle />
    </ReadingProvider>
  );
}
