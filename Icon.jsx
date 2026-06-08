/* global React, lucide */

// Lucide icon helper — same approach as the design system.
const Icon = ({ name, size = 18, strokeWidth = 2, className = "", style = {} }) => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = "";
    const el = document.createElement("i");
    el.setAttribute("data-lucide", name);
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.display = "inline-flex";
    ref.current.appendChild(el);
    window.lucide.createIcons({
      attrs: { width: size, height: size, "stroke-width": strokeWidth },
      elements: [el]
    });
  }, [name, size, strokeWidth]);
  return <span ref={ref} className={className} style={{ display: "inline-flex", width: size, height: size, ...style }} aria-hidden="true" />;
};

// Star — small star used in stickers/decorations
const Star = ({ size = 32, color = "currentColor", className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
    <path d="M12 2 L14.6 9 L22 9.5 L16.2 14 L18 22 L12 17.7 L6 22 L7.8 14 L2 9.5 L9.4 9 Z"
          fill={color} stroke={color} strokeWidth="1" strokeLinejoin="round" />
  </svg>
);

// Burst / sticker shape — used as decorative outline
const Burst = ({ size = 120, color = "currentColor", className = "", points = 18 }) => {
  const r1 = 50, r2 = 44;
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? r1 : r2;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI/2;
    pts.push(`${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`);
  }
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      <polygon points={pts.join(" ")} fill={color} />
    </svg>
  );
};

window.Icon = Icon;
window.Star = Star;
window.Burst = Burst;

// Scroll-reveal hook — applies .is-visible when element enters viewport.
window.useReveal = function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -10% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

// Word-stagger helper — splits a string into <span class="word"> with delay.
window.Words = function Words({ text, delay = 0, step = 60 }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span
            className="word"
            style={{ animationDelay: `${delay + i * step}ms` }}
          >{w}</span>
          {i < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </>
  );
};
