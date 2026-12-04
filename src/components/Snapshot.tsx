import { Briefcase, Clock, Download, GraduationCap, Mail, MapPin, Sparkles, Target, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import { profile, snapshot } from "../data/content";

const icons: Record<string, LucideIcon> = { "Target role": Target, Education: GraduationCap, Experience: Briefcase, Location: MapPin, Availability: Clock };

export default function Snapshot() {
  if (snapshot.length === 0) return null;
  return (
    <section className="mx-auto -mt-10 max-w-6xl px-6 pb-4">
      <Reveal className="rounded-3xl border border-line bg-card/90 p-6 shadow-xl shadow-accent/10 backdrop-blur md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-display text-xl">Recruiter snapshot</p>
          <div className="flex flex-wrap gap-3">
            <a href={profile.resume} download className="btn btn-solid !px-5 !py-2.5"><Download size={16} /> Resume</a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost !px-5 !py-2.5"><Mail size={16} /> Email me</a>
          </div>
        </div>
        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {snapshot.map((x) => {
            const Icon = icons[x.label] ?? Sparkles;
            return (
              <div key={x.label} className="flex gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent"><Icon size={18} /></span>
                <div><dt className="text-xs uppercase tracking-wider text-muted">{x.label}</dt><dd className="mt-0.5 text-sm font-medium">{x.value}</dd></div>
              </div>
            );
          })}
        </dl>
      </Reveal>
    </section>
  );
}
