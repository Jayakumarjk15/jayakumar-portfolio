const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { paper: c("paper"), ink: c("ink"), muted: c("muted"), line: c("line"), card: c("card"), accent: c("accent") },
    fontFamily: { display: ["Fraunces", "Georgia", "serif"], sans: ["Inter", "system-ui", "sans-serif"] },
    keyframes: {
      float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
      orbit: { to: { transform: "rotate(360deg)" } },
      "orbit-rev": { to: { transform: "rotate(-360deg)" } },
      marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      "marquee-rev": { from: { transform: "translateX(-50%)" }, to: { transform: "translateX(0)" } },
    },
    animation: {
      float: "float 6s ease-in-out infinite", orbit: "orbit 28s linear infinite", "orbit-rev": "orbit-rev 28s linear infinite",
      marquee: "marquee 45s linear infinite", "marquee-rev": "marquee-rev 50s linear infinite",
    },
  } },
  plugins: [],
};
