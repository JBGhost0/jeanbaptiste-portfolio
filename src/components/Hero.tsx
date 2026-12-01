"use client";
import dynamic from "next/dynamic";
import Safe3D from "./Safe3D";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <div aria-hidden className="herogl" />
      <Safe3D className="heroscene">
        <HeroScene />
      </Safe3D>
      <div className="herotext">
        <p className="rise mono lime" style={{ animationDelay: "0.1s", letterSpacing: "0.2em" }}>AGRONOMIE × CODE</p>
        <h1 className="rise" style={{ animationDelay: "0.25s" }}>
          Jean-Baptiste<br /><span className="lime">Mahougnon</span> DADA
        </h1>
        <p className="rise lede muted" style={{ animationDelay: "0.45s" }}>
          Technicien agronome en nutrition et transformation alimentaire, et développeur. Là où la terre rencontre le code.
        </p>
        <div className="rise herobtns" style={{ animationDelay: "0.65s" }}>
          <a href="#projets" className="pill solid">Voir mes projets</a>
          <a href="#contact" className="pill line">Me contacter</a>
        </div>
      </div>
    </section>
  );
}
