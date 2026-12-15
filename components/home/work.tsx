"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Check, Radio } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "../../lib/home-data";
import { ProductPreview } from "../product-preview";
import { FitScale, Reveal } from "./fx";

function DeckCard({ p, i, n, progress, compact }: { p: Project; i: number; n: number; progress: MotionValue<number>; compact: boolean }) {
  const reduce = useReducedMotion();
  // Phones get a stronger shrink, tilt and shade so the stacking reads clearly on a small screen.
  const step = compact ? 0.06 : 0.03;
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * step]);
  const tilt = useTransform(progress, [i / n, Math.min(1, (i + 1.2) / n)], [0, compact && i < n - 1 ? 7 : 0]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 1) / n)], [0, i === n - 1 ? 0 : compact ? 0.4 : 0.18]);
  return (
    <div className="gp-deck-slot" style={{ ["--slot" as string]: i }}>
      <motion.article className={`gp-card tone-${p.tone}`} id={`project-${p.index}`} style={reduce ? undefined : { scale, rotateX: tilt, transformPerspective: 1000 }}>
        <motion.div className="gp-card-dim" style={reduce ? undefined : { opacity: dim }} aria-hidden="true" />
        <div className="gp-card-copy">
          <div className="gp-card-top">
            <span className="gp-card-index">{p.index}<small>/{String(n).padStart(2, "0")}</small></span>
            <span className="gp-card-group">{p.group}</span>
            {p.live && <span className="gp-card-live"><Radio size={13} aria-hidden="true" /> Live</span>}
          </div>
          <p className="gp-card-kind">{p.kind}</p>
          <h3>{p.title}</h3>
          <p className="gp-card-desc">{p.description}</p>
          <ul className="gp-card-tags" aria-label="Technologies">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="gp-card-ctas">
            {p.route
              ? <a className="gp-btn gp-btn-light" href={p.route}>Read the case study <ArrowUpRight size={16} aria-hidden="true" /><span className="gp-sr"> for {p.title}</span></a>
              : <a className="gp-btn gp-btn-light" href="#contact">Discuss this project <ArrowUpRight size={16} aria-hidden="true" /><span className="gp-sr"> ({p.title})</span></a>}
            {p.live && <a className="gp-btn gp-btn-outline" href={p.live} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={16} aria-hidden="true" /><span className="gp-sr"> of {p.title} (opens in a new tab)</span></a>}
          </div>
          <p className="gp-card-result is-foot"><Check size={15} aria-hidden="true" /> {p.result}</p>
        </div>
        <div className="gp-card-visual" aria-hidden="true">
          <div className="gp-card-glow" />
          <div className="gp-card-frame"><FitScale><ProductPreview type={p.preview} /></FitScale></div>
          <span className="gp-card-watermark">{p.index}</span>
        </div>
      </motion.article>
    </div>
  );
}

export function Work() {
  const deck = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] });
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return (
    <section className="gp-work gp-light" id="work">
      <div className="gp-shell">
        <div className="gp-section-head">
          <Reveal className="gp-label"><span>03</span> Selected work</Reveal>
          <Reveal as="header" delay={0.05}><h2>Seven products. <em>One thread:</em> useful AI.</h2></Reveal>
          <Reveal delay={0.1}><p>Enterprise assistants at ValueLabs and independent AI apps I designed, built and deployed. Three of them are live; try them.</p></Reveal>
        </div>
        <div className="gp-deck" ref={deck}>
          {projects.map((p, i) => <DeckCard key={p.index} p={p} i={i} n={projects.length} progress={scrollYProgress} compact={compact} />)}
        </div>
      </div>
    </section>
  );
}
