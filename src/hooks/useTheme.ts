import { useEffect, useState } from "react";
// Accent colour options. Edit or add your own (RGB values).
export const accents = [
  { name: "Vermilion", rgb: "200 69 43" },
  { name: "Ocean", rgb: "37 99 235" },
  { name: "Emerald", rgb: "5 150 105" },
  { name: "Violet", rgb: "124 58 237" },
  { name: "Amber", rgb: "217 119 6" },
];
export function useTheme() {
  const [dark, setDark] = useState<boolean>(() => {
    try { const s = localStorage.getItem("dark"); if (s !== null) return s === "1"; } catch { /* ignore */ }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [accent, setAccent] = useState<number>(() => {
    try { const s = Number(localStorage.getItem("accent")); if (accents[s]) return s; } catch { /* ignore */ }
    return 0;
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.setProperty("--accent", accents[accent].rgb);
    try { localStorage.setItem("dark", dark ? "1" : "0"); localStorage.setItem("accent", String(accent)); } catch { /* ignore */ }
  }, [dark, accent]);
  return { dark, setDark, accent, setAccent };
}
