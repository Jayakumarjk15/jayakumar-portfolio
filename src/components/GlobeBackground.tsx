import { useEffect, useRef } from "react";

type V = [number, number, number];
const ll = (lat: number, lon: number): V => {
  const f = (lat * Math.PI) / 180, l = (lon * Math.PI) / 180;
  return [Math.cos(f) * Math.sin(l), Math.sin(f), Math.cos(f) * Math.cos(l)];
};
// 0 Bengaluru, 1 London, 2 New York, 3 Singapore, 4 Tokyo, 5 Sydney, 6 Frankfurt, 7 Sao Paulo, 8 Dubai, 9 San Francisco
const C: V[] = [ll(12.97, 77.59), ll(51.5, -0.12), ll(40.7, -74), ll(1.35, 103.8), ll(35.7, 139.7), ll(-33.9, 151.2), ll(50.1, 8.7), ll(-23.5, -46.6), ll(25.2, 55.3), ll(37.8, -122.4)];
const ARCS: [number, number][] = [[0, 1], [0, 3], [0, 8], [0, 2], [0, 4], [1, 2], [2, 9], [3, 5], [6, 2], [8, 6], [4, 9], [7, 2], [1, 6]];
const TILT = 0.4;
const DOTS: V[] = Array.from({ length: 900 }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 900, r = Math.sqrt(1 - y * y), p = i * 2.399963;
  return [r * Math.cos(p), y, r * Math.sin(p)] as V;
});
const rot = (v: V, yaw: number): V => {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), ct = Math.cos(TILT), st = Math.sin(TILT);
  const x = v[0] * cy + v[2] * sy, z = -v[0] * sy + v[2] * cy;
  return [x, v[1] * ct - z * st, v[1] * st + z * ct];
};
const slerp = (a: V, b: V, t: number): V => {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const w = Math.acos(dot), s = Math.sin(w) || 1;
  const k1 = Math.sin((1 - t) * w) / s, k2 = Math.sin(t * w) / s;
  const lift = 1 + 0.2 * Math.sin(Math.PI * t);
  return [(a[0] * k1 + b[0] * k2) * lift, (a[1] * k1 + b[1] * k2) * lift, (a[2] * k1 + b[2] * k2) * lift];
};

export default function GlobeBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (time: number) => {
      const c = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().replace(/ /g, ",");
      const narrow = w < 768;
      const R = narrow ? w * 0.75 : Math.min(w, h) * 0.52;
      const cx = narrow ? w / 2 : w * 0.7, cy = h * 0.52;
      const t = reduce ? 0 : time;
      const yaw = 0.8 + t * 0.00005 + window.scrollY * 0.0006;
      const P = (v: V): [number, number, number] => { const r = rot(v, yaw); return [cx + R * r[0], cy - R * r[1], r[2]]; };
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.15);
      g.addColorStop(0, `rgba(${c},.05)`); g.addColorStop(0.85, `rgba(${c},.10)`); g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.15, 0, 6.283); ctx.fill();
      ctx.strokeStyle = `rgba(${c},.3)`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.stroke();
      for (const d of DOTS) {
        const [x, y, z] = P(d);
        if (z <= 0) continue;
        ctx.fillStyle = `rgba(${c},${0.12 + 0.45 * z})`; ctx.fillRect(x, y, 1.4, 1.4);
      }
      ARCS.forEach(([i, j], n) => {
        ctx.strokeStyle = `rgba(${c},.4)`; ctx.lineWidth = 1; ctx.beginPath();
        let pen = false;
        for (let s = 0; s <= 48; s++) {
          const [x, y, z] = P(slerp(C[i], C[j], s / 48));
          if (z > 0) { pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; } else pen = false;
        }
        ctx.stroke();
        const tt = reduce ? 0.5 : ((time * 0.0003 + n * 0.17) % 1);
        const [px, py, pz] = P(slerp(C[i], C[j], tt));
        if (pz > 0) {
          ctx.fillStyle = `rgba(${c},.25)`; ctx.beginPath(); ctx.arc(px, py, 6, 0, 6.283); ctx.fill();
          ctx.fillStyle = `rgba(${c},1)`; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, 6.283); ctx.fill();
        }
      });
      C.forEach((v, k) => {
        const [x, y, z] = P(v);
        if (z <= 0) return;
        const ph = reduce ? 0.3 : ((time * 0.0007 + k * 0.13) % 1);
        ctx.fillStyle = `rgba(${c},1)`; ctx.beginPath(); ctx.arc(x, y, k === 0 ? 4 : 2.8, 0, 6.283); ctx.fill();
        ctx.strokeStyle = `rgba(${c},${0.6 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x, y, 4 + ph * 14, 0, 6.283); ctx.stroke();
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    resize();
    raf = requestAnimationFrame(draw);
    const onScroll = () => { if (reduce) requestAnimationFrame(draw); };
    window.addEventListener("resize", resize); window.addEventListener("scroll", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("scroll", onScroll); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-50" />;
}
