import type { NextConfig } from "next";

const repo = "jeanbaptiste-portfolio";
// Sous-dossier uniquement sur GitHub Pages (https://JBGhost0.github.io/jeanbaptiste-portfolio/)
const base = process.env.GITHUB_ACTIONS === "true" ? `/${repo}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: base,
  assetPrefix: base ? `${base}/` : "",
  env: { NEXT_PUBLIC_BASE: base },
};

export default nextConfig;
