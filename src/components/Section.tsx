import type { ReactNode } from "react";
import Reveal from "./Reveal";
export default function Section({ id, index, title, children }: { id: string; index: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <Reveal className="mb-12 flex items-baseline gap-4 border-b border-line pb-5">
        <span className="h-px w-8 bg-accent" />
        <h2 className="font-display text-3xl md:text-5xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}
