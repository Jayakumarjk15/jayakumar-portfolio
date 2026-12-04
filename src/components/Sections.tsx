import { ArrowUpRight, Github, GraduationCap, Linkedin, Mail, Phone } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import { education, experience, featuredSkills, profile, projects, skills } from "../data/content";

export function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="max-w-3xl space-y-5 text-lg text-muted">
        {profile.about.map((p, i) => <Reveal key={i} delay={i * 0.1}><p>{p}</p></Reveal>)}
      </div>
    </Section>
  );
}

export function Skills() {
  const all = skills.flatMap((g) => g.items);
  const rows = [all.slice(0, Math.ceil(all.length / 2)), all.slice(Math.ceil(all.length / 2))];
  return (
    <Section id="skills" index="02" title="Skills">
      {featuredSkills.length > 0 && (
        <Reveal className="mb-10">
          <p className="mb-3 text-sm font-medium text-muted">Core skills</p>
          <ul className="flex flex-wrap gap-2">
            {featuredSkills.map((x, i) => <li key={i} className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white shadow-md shadow-accent/25">{x}</li>)}
          </ul>
        </Reveal>
      )}
      <div className="group mb-10 space-y-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]" aria-hidden>
        {rows.map((row, r) => (
          <div key={r} className={`flex w-max gap-3 group-hover:[animation-play-state:paused] ${r === 0 ? "animate-marquee" : "animate-marquee-rev"}`}>
            {[...row, ...row].map((x, i) => <span key={i} className="whitespace-nowrap rounded-full border border-line bg-card px-4 py-1.5 text-sm text-muted">{x}</span>)}
          </div>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={i} delay={(i % 3) * 0.1} className="rounded-2xl border border-line bg-card p-7">
            <h3 className="mb-4 font-display text-xl">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((x, j) => <li key={j} className="rounded-full border border-line bg-accent/5 px-3 py-1 text-sm text-muted transition hover:border-accent hover:text-accent">{x}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="03" title="Projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={i} delay={i * 0.1} className="group flex flex-col rounded-2xl border border-line bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/60">
            <h3 className="font-display text-2xl">{p.title}</h3>
            <p className="mt-3 flex-1 text-muted">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((t, j) => <span key={j} className="text-xs text-accent">#{t}</span>)}</div>
            {(p.live || p.repo) && (
              <div className="mt-5 flex gap-4 border-t border-line pt-4 text-sm">
                {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-accent">Live <ArrowUpRight size={14} /></a>}
                {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-accent"><Github size={14} /> Code</a>}
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

type Item = { title: string; sub?: string; period: string; badge?: string; points: string[] };
function Timeline({ items, icon }: { items: Item[]; icon?: boolean }) {
  return (
    <ol className="relative ml-2 space-y-10 border-l border-line pl-8">
      {items.map((e, i) => (
        <Reveal key={i}>
          <li className="relative rounded-2xl border border-line bg-card p-6 transition hover:border-accent/60">
            <span className="absolute -left-[2.9rem] top-7 h-3 w-3 rounded-full bg-accent ring-4 ring-paper" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent">{e.period}</p>
              {e.badge && <p className="rounded-full border border-accent px-3 py-1 text-xs font-medium text-accent">{e.badge}</p>}
            </div>
            <h3 className="mt-3 flex items-center gap-2 font-display text-2xl">{icon && <GraduationCap size={22} className="text-accent" />}{e.title}</h3>
            {e.sub && <p className="text-accent">{e.sub}</p>}
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">{e.points.map((x, j) => <li key={j}>{x}</li>)}</ul>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="04" title="Experience">
      <Timeline items={experience.map((e) => ({ title: e.role, sub: e.org, period: e.period, points: e.points }))} />
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" index="05" title="Education">
      <Timeline icon items={education.map((e) => ({ title: e.degree, sub: e.school, period: e.period, badge: e.detail, points: e.points }))} />
    </Section>
  );
}

export function Contact() {
  const links = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    ...(profile.phone ? [{ icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` }] : []),
    { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
    { icon: Github, label: "GitHub", href: profile.github },
  ];
  return (
    <Section id="contact" index="05" title="Contact">
      <Reveal>
        <p className="max-w-2xl font-display text-3xl md:text-4xl">Let's talk about your next opportunity<span className="text-accent">.</span></p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {links.map(({ icon: Icon, label, href }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 transition hover:border-accent hover:text-accent">
              <Icon size={20} /> <span className="truncate">{label}</span>
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
