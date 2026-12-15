"use client";

import { animate, motion, useInView, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Calls `cb` once the intro curtain has lifted (or immediately when it was skipped). */
export function onIntroDone(cb: () => void) {
  const html = document.documentElement;
  if (html.dataset.intro === "seen" || html.dataset.intro === "done") { cb(); return () => {}; }
  let fired = false;
  const handler = () => { if (fired) return; fired = true; cleanup(); cb(); };
  const fallback = window.setTimeout(handler, 3400);
  function cleanup() {
    window.removeEventListener("gp:intro-lift", handler);
    window.removeEventListener("gp:intro-done", handler);
    window.clearTimeout(fallback);
  }
  window.addEventListener("gp:intro-lift", handler);
  window.addEventListener("gp:intro-done", handler);
  return cleanup;
}

export function Magnetic({ children, strength = 0.28, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={`gp-magnetic ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}=+*";

/** Text that briefly scrambles on hover — the visible label stays readable to assistive tech. */
export function Scramble({ text }: { text: string }) {
  const [out, setOut] = useState(text);
  const timer = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const run = () => {
    if (reduce) return;
    let frame = 0;
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      frame++;
      setOut(text.split("").map((ch, i) => (ch === " " || i < frame / 2 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""));
      if (frame / 2 >= text.length) { window.clearInterval(timer.current!); setOut(text); }
    }, 28);
  };
  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);
  return <span className="gp-scramble" onPointerEnter={run} onFocus={run}><span aria-hidden="true">{out}</span><span className="gp-sr">{text}</span></span>;
}

export function Counter({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const started = useRef(false);
  useEffect(() => { if (!reduce) setShown(0); }, [reduce]);
  useEffect(() => {
    if (!inView || reduce || started.current) return;
    started.current = true;
    const controls = animate(0, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2, onUpdate: (v) => setShown(v) });
    return () => controls.stop();
  }, [inView, reduce, value]);
  return <span ref={ref}>{shown.toFixed(decimals)}{suffix}</span>;
}

export function Reveal({ children, delay = 0, className = "", y = 34, as = "div" }: { children: ReactNode; delay?: number; className?: string; y?: number; as?: "div" | "li" | "header" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Content that is already on screen stays put; only content below the fold animates in.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.style.setProperty("--rv-y", `${y}px`);
    el.style.setProperty("--rv-delay", `${delay}s`);
    el.classList.add("gp-reveal-pending");
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add("gp-reveal-in"); io.disconnect(); }
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [delay, y]);
  const Tag = as;
  return <Tag ref={ref as never} className={`gp-reveal ${className}`}>{children}</Tag>;
}

/** Scales a fixed-size preview (530 × 262) to the width of its frame. */
export function FitScale({ children, width = 530, height = 262 }: { children: ReactNode; width?: number; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className="gp-fit" style={{ aspectRatio: `${width} / ${height}` }}>
      <div className="gp-fit-inner" style={{ width, height, transform: `scale(${scale})` } as CSSProperties}>{children}</div>
    </div>
  );
}

/** Pointer-tracked radial light used on cards (sets --x / --y). */
export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`gp-spotlight ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}
