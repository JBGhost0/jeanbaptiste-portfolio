import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { About, Skills, Journey, Experience, Projects, Gallery, Hobbies, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Journey />
      <Experience />
      <Projects />
      <Gallery />
      <Hobbies />
      <Contact />
      <footer className="foot">© 2026 Jean-Baptiste Mahougnon DADA</footer>
    </main>
  );
}
