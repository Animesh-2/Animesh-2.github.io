import { About } from "@/components/About";
import { BugHunt } from "@/components/BugHunt";
import { Contact, Footer } from "@/components/Contact";
import { CommandPalette } from "@/components/CommandPalette";
import { CursorFx } from "@/components/CursorFx";
import { CustomCursor } from "@/components/CustomCursor";
import { CursorGlow, EasterEggs, MatrixRain, ScrollProgress } from "@/components/Effects";
import { GithubLive } from "@/components/GithubLive";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { VelocityMarquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Terminal } from "@/components/Terminal";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <CustomCursor />
      <CursorFx />
      <BugHunt />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <div className="border-y border-line bg-card py-4">
          <VelocityMarquee text="Full Stack Developer" base={-3} />
          <VelocityMarquee text="React · Node.js · MongoDB" base={3} outline />
        </div>
        <About />
        <Skills />
        <Journey />
        <Projects />
        <div className="wrap">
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
