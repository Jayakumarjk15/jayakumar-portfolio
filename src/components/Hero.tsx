import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Download, MapPin, Server, Shield, Terminal, User, Wifi, type LucideIcon } from "lucide-react";
import { featuredSkills, profile } from "../data/content";
const orbit: { Icon: LucideIcon; pos: string }[] = [
  { Icon: Wifi, pos: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" },
  { Icon: Shield, pos: "right-0 top-1/2 -translate-y-1/2 translate-x-1/2" },
  { Icon: Server, pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
  { Icon: Terminal, pos: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2" },
];

function RotatingWords() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (featuredSkills.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % featuredSkills.length), 2200);
    return () => clearInterval(t);
  }, []);
  if (featuredSkills.length === 0) return null;
  return (
    <p className="mt-5 font-mono text-sm text-muted">
      Skilled in:{" "}
      <AnimatePresence mode="wait">
        <motion.span key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="inline-block text-accent">{featuredSkills[i]}</motion.span>
      </AnimatePresence>
    </p>
  );
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pb-16 pt-28 md:grid-cols-[1.3fr_1fr]">
      <div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mb-5 flex items-center gap-2 text-sm text-muted">
          <MapPin size={14} className="text-accent" /> {profile.location}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-5xl leading-[1.05] md:text-7xl">
          {profile.name}<span className="text-accent">.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-4 text-xl text-accent">{profile.role}</motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6 max-w-xl text-lg text-muted">{profile.tagline}</motion.p>
        <RotatingWords />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-10 flex flex-wrap gap-4">
          <a href={profile.resume} download className="btn btn-solid"><Download size={16} /> Download resume</a>
          <a href="#contact" className="btn btn-ghost">Get in touch <ArrowDown size={16} /></a>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3 }}
        className="relative mx-auto aspect-[4/5] w-full max-w-sm">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 hidden aspect-square w-[125%] -translate-x-1/2 -translate-y-1/2 lg:block">
          <div className="h-full w-full animate-orbit rounded-full border border-dashed border-accent/30">
            {orbit.map(({ Icon, pos }, i) => (
              <span key={i} className={`absolute ${pos}`}>
                <span className="flex h-11 w-11 animate-orbit-rev items-center justify-center rounded-full border border-accent/40 bg-card text-accent shadow-lg"><Icon size={20} /></span>
              </span>
            ))}
          </div>
        </div>
        <div className="absolute -inset-3 translate-x-3 translate-y-3 rounded-[2rem] border border-accent/40" />
        <div className="relative h-full animate-float overflow-hidden rounded-[2rem] bg-gradient-to-br from-line to-card">
          {profile.photo ? <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
            : <div className="flex h-full flex-col items-center justify-center gap-3 text-muted"><User size={64} strokeWidth={1} /><span className="text-xs">Your photo here</span></div>}
        </div>
      </motion.div>
    </section>
  );
}
