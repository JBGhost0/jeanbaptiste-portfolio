import Nav from "@/components/Nav";
import { Hero, Marquee, Projects, Gallery, Experience, Skills, Journey, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Projects />
        <Gallery />
        <Experience />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <footer className="foot">© 2026 Jean-Baptiste Mahougnon DADA · Technicien agronome & développeur web</footer>
    </>
  );
}
