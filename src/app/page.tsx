import Nav from "@/components/Nav";
import { Hero, Profile, Skills, Journey, Experience, Projects, Gallery, Hobbies, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="page">
        <Hero />
        <Profile />
        <Skills />
        <Journey />
        <Experience />
        <Projects />
        <Gallery />
        <Hobbies />
        <Contact />
      </main>
      <footer className="foot">© 2026 Jean-Baptiste Mahougnon DADA</footer>
    </>
  );
}
