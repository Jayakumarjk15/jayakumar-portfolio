import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { layout, profile } from "../data/content";
import { accents } from "../hooks/useTheme";

const nav = layout.filter((l) => l.show).map((l) => l.label);
type Props = { dark: boolean; setDark: (v: boolean) => void; accent: number; setAccent: (n: number) => void };

export default function Navbar({ dark, setDark, accent, setAccent }: Props) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur">
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-display text-lg">{profile.name}<span className="text-accent">.</span></a>
        <nav className="hidden gap-8 md:flex">
          {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="text-sm text-muted transition hover:text-accent">{n}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden gap-1.5 sm:flex">
            {accents.map((a, i) => (
              <button key={a.name} aria-label={`${a.name} colour`} onClick={() => setAccent(i)} style={{ background: `rgb(${a.rgb})` }}
                className={`h-4 w-4 rounded-full transition ${accent === i ? "ring-2 ring-ink/60 ring-offset-2 ring-offset-paper" : "opacity-70 hover:opacity-100"}`} />
            ))}
          </div>
          <button aria-label="Toggle dark mode" onClick={() => setDark(!dark)} className="rounded-full border border-line p-2 transition hover:border-accent hover:text-accent">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-line bg-paper px-6 py-5 md:hidden">
          {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="text-base">{n}</a>)}
        </nav>
      )}
    </header>
  );
}
