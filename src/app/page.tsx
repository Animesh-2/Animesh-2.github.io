import { About } from "@/components/About";
import { Contact, Footer } from "@/components/Contact";
import { CommandPalette } from "@/components/CommandPalette";
import { CursorGlow, EasterEggs, MatrixRain, ScrollProgress } from "@/components/Effects";
import { GithubLive } from "@/components/GithubLive";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Terminal } from "@/components/Terminal";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <div className="mx-auto max-w-6xl px-5">
          <GithubLive />
        </div>
        <Terminal />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
      <EasterEggs />
      <MatrixRain />
    </>
  );
}
