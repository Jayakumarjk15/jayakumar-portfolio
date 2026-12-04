import { useEffect, useRef } from "react";
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let raf = 0;
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        ref.current?.style.setProperty("--mx", `${e.clientX}px`);
        ref.current?.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("mousemove", move);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", move); };
  }, []);
  return <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[5]" style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 30%), rgb(var(--accent) / .10), transparent 70%)" }} />;
}
