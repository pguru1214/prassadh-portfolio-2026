"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { stackLayers } from "../../lib/home-data";
import { Counter, Magnetic, onIntroDone } from "./fx";

function PlateArt({ id }: { id: string }) {
  if (id === "ux") return <div className="gp-art art-ux"><i /><i /><i /><b /></div>;
  if (id === "ui") return <div className="gp-art art-ui"><span>Button</span><span>Card</span><span>AnswerCard</span></div>;
  if (id === "api") return <div className="gp-art art-api"><code>POST /ask</code><code>SSE stream</code></div>;
  if (id === "ai") return <div className="gp-art art-ai"><i /><i /><i /><i /><i /></div>;
  return <div className="gp-art art-data"><i /><i /><i /><i /></div>;
}

function LivingStack() {
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const activeIdx = stackLayers.findIndex((l) => l.id === active);
  const rx = useSpring(0, { stiffness: 80, damping: 18 });
  const ry = useSpring(0, { stiffness: 80, damping: 18 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: none)").matches) return;
    let k = -1;
    const id = window.setInterval(() => {
      k = (k + 1) % (stackLayers.length + 1);
      setActive(k === stackLayers.length ? null : stackLayers[k].id);
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rx.set(((e.clientY / window.innerHeight) - 0.5) * -10);
      ry.set(((e.clientX / window.innerWidth) - 0.5) * 14);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rx, ry]);

  return (
    <div className="gp-stack-wrap" aria-label="The full stack I build, from experience design to data">
      <motion.div className="gp-stack-tilt" style={{ rotateX: rx, rotateY: ry }}>
        <div className="gp-stack" data-active={active ?? undefined}>
          {stackLayers.map((l, i) => (
            <div key={l.id} className={`gp-plate plate-${l.id}${active === l.id ? " is-active" : ""}${activeIdx >= 0 && i < activeIdx ? " is-above" : ""}`}
              style={{ "--i": i, "--lift": activeIdx < 0 ? 0 : i < activeIdx ? 120 : i === activeIdx ? 18 : 0 } as CSSProperties}
              onPointerEnter={() => setActive(l.id)} onPointerLeave={() => setActive(null)} aria-hidden="true">
              <div className="gp-plate-face">
                <span className="gp-plate-n">{l.n}</span>
                <b>{l.name}</b>
                <small>{l.detail}</small>
                <PlateArt id={l.id} />
              </div>
            </div>
          ))}
          <div className="gp-packets" aria-hidden="true"><i /><i /><i /></div>
        </div>
      </motion.div>
      <ol className="gp-stack-legend">
        {stackLayers.map((l) => (
          <li key={l.id} className={active === l.id ? "is-active" : ""} onPointerEnter={() => setActive(l.id)} onPointerLeave={() => setActive(null)}>
            <span>{l.n}</span><b>{l.name}</b><small>{l.detail}</small>
          </li>
        ))}
      </ol>
      <p className="gp-stack-caption"><i aria-hidden="true" /> A request travels down the stack. A grounded answer travels back up.</p>
    </div>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const lift = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    const el = root.current; if (!el) return;
    gsap.registerPlugin(SplitText);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let split: SplitText | null = null;
    const ctx = gsap.context(() => {}, el);
    const stop = onIntroDone(() => {
      ctx.add(() => {
        el.classList.add("is-ready");
        if (reduce) return;
        split = SplitText.create(el.querySelector(".gp-hero-title")!, { type: "lines,chars", mask: "lines" });
        gsap.timeline({ defaults: { ease: "expo.out" } })
          .from(split.chars, { yPercent: 115, rotate: 7, duration: 1.35, stagger: 0.024 })
          .from("[data-hero-fade]", { y: 28, autoAlpha: 0, duration: 1.1, stagger: 0.09 }, "-=1.05")
          .fromTo(".gp-stack", { "--gap": 2, autoAlpha: 0, y: 60 }, { "--gap": 44, autoAlpha: 1, y: 0, duration: 2, ease: "expo.out" }, "-=1.5")
          .from(".gp-stack-legend li", { x: 24, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, "-=1.5");
      });
    });
    return () => { stop(); split?.revert(); ctx.revert(); };
  }, []);

  return (
    <section className="gp-hero" id="top" ref={root}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}>
      <div className="gp-hero-bg" aria-hidden="true">
        <div className="gp-aurora a1" /><div className="gp-aurora a2" /><div className="gp-aurora a3" />
        <div className="gp-dotgrid" /><div className="gp-cursorlight" />
      </div>

      <div className="gp-hero-inner gp-shell">
        <motion.div className="gp-hero-copy" style={{ y: lift, opacity: fade }}>
          <h1 className="gp-kicker" data-hero-fade><span className="gp-live" aria-hidden="true" /> <span className="gp-kicker-name">Guru Prasad</span> <span className="gp-kicker-sep" aria-hidden="true">·</span> <span>Senior AI Full Stack Engineer <span className="gp-kicker-sep">/</span> UX Designer</span></h1>
          <p className="gp-hero-title">Intelligence, engineered with <em>empathy.</em></p>
          <p className="gp-hero-lede" data-hero-fade>
            I&apos;m <strong>Guru Prasad</strong>. For 6.6+ years I&apos;ve built AI products end to end, from RAG pipelines, agent workflows and MCP integrations
            to the interfaces that make people trust them. I think like a designer and build like an engineer.
          </p>
          <div className="gp-hero-ctas" data-hero-fade>
            <Magnetic><a className="gp-btn gp-btn-primary" href="#work">Explore the work <ArrowDownRight size={18} aria-hidden="true" /></a></Magnetic>
            <a className="gp-btn gp-btn-ghost" href="#contact">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </motion.div>
        <LivingStack />
      </div>

      <div className="gp-hero-stats gp-shell" data-hero-fade>
        <div><strong><Counter value={6.6} decimals={1} suffix="+" /></strong><span>years building<br />digital products</span></div>
        <div><strong><Counter value={909} /></strong><span>golden Q&amp;A items<br />in AI evaluation</span></div>
        <div><strong><Counter value={6} suffix="+" /></strong><span>AI apps built,<br />enterprise &amp; independent</span></div>
        <div><strong><Counter value={50} suffix="+" /></strong><span>reusable components<br />shipped to teams</span></div>
      </div>
      <a className="gp-scroll-cue" href="#about" aria-label="Scroll to About"><span aria-hidden="true" /></a>
    </section>
  );
}
