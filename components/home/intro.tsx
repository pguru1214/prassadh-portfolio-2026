"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";

const STEPS = ["designing the experience", "wiring the intelligence", "grounding it in data", "shipping the stack"];

/** First-visit curtain. Plays once per session and is skipped for reduced motion. */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const html = document.documentElement;
    const finish = () => {
      html.dataset.intro = "done";
      try { sessionStorage.setItem("gp-intro", "1"); } catch {}
      window.dispatchEvent(new Event("gp:intro-done"));
      setDone(true);
    };
    if (html.dataset.intro === "seen" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }
    const el = root.current; if (!el) return;
    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      const tl = gsap.timeline({ onComplete: finish });
      tl.from(".gp-intro-mark", { scale: 0.6, autoAlpha: 0, duration: 0.6, ease: "expo.out" })
        .from(".gp-intro-meta", { y: 14, autoAlpha: 0, duration: 0.5, ease: "power3.out" }, "<0.1")
        .to(counter, { v: 100, duration: 1.25, ease: "power2.inOut", onUpdate: () => { setCount(Math.round(counter.v)); setStep(Math.min(3, Math.floor(counter.v / 25.01))); } }, 0.15)
        .to(".gp-intro-bar i", { scaleX: 1, duration: 1.25, ease: "power2.inOut" }, 0.15)
        .to(".gp-intro-content", { y: -30, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, "+=0.05")
        .to(".gp-intro-panel", { yPercent: -101, duration: 0.95, ease: "expo.inOut", stagger: 0.07 }, "-=0.1")
        .add(() => window.dispatchEvent(new Event("gp:intro-lift")), "-=0.75");
    }, el);
    return () => ctx.revert();
  }, []);

  if (done) return null;
  return (
    <div className="gp-intro" ref={root} aria-hidden="true">
      <div className="gp-intro-panel" /><div className="gp-intro-panel" /><div className="gp-intro-panel" /><div className="gp-intro-panel" />
      <div className="gp-intro-content">
        <div className="gp-intro-mark"><span>G</span><em>P</em></div>
        <div className="gp-intro-meta">
          <span className="gp-intro-count">{String(count).padStart(3, "0")}</span>
          <span className="gp-intro-step">{STEPS[step]}</span>
        </div>
        <div className="gp-intro-bar"><i /></div>
      </div>
    </div>
  );
}
