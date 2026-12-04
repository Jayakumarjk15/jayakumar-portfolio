import type { ReactNode } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Snapshot from "./components/Snapshot";
import FloatingCTA from "./components/FloatingCTA";
import GlobeBackground from "./components/GlobeBackground";
import CursorGlow from "./components/CursorGlow";
import { About, Skills, Projects, Experience, Education, Contact } from "./components/Sections";
import { layout, profile } from "./data/content";
import { useTheme } from "./hooks/useTheme";

const views: Record<string, ReactNode> = {
  about: <About />, skills: <Skills />, projects: <Projects />, experience: <Experience />, education: <Education />, contact: <Contact />,
};

export default function App() {
  const t = useTheme();
  return (
    <>
      <GlobeBackground />
      <CursorGlow />
      <div className="relative z-10">
        <Navbar {...t} />
        <main>
          <Hero />
          <Snapshot />
          {layout.filter((l) => l.show).map((l) => <div key={l.id}>{views[l.id]}</div>)}
        </main>
        <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} {profile.name}</footer>
        <FloatingCTA />
      </div>
    </>
  );
}
