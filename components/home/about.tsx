"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowUpRight, Check, MoveHorizontal, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Reveal } from "./fx";

function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const split = SplitText.create(el, { type: "words" });
    const tween = gsap.fromTo(split.words, { opacity: 0.12 }, {
      opacity: 1, ease: "none", stagger: 0.08,
      scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: 0.6 },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); split.revert(); };
  }, []);
  return (
    <p className="gp-manifesto-text" ref={ref}>
      Most AI demos stop at the model. I build the whole product: the <em>retrieval</em> that grounds an answer, the <em>services</em> that keep it
      safe, and the <em>interface</em> that earns a person&apos;s trust.
    </p>
  );
}

function TwoMinds() {
  const frame = useRef<HTMLDivElement>(null);
  const inView = useInView(frame, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [pos, setPos] = useState(50);
  const touched = useRef(false);

  useEffect(() => {
    if (!inView || reduce) return;
    // a gentle sweep that hints the slider is interactive
    const controls = animate(50, [50, 18, 82, 50], { duration: 3.2, ease: "easeInOut", onUpdate: (v) => { if (!touched.current) setPos(v); } });
    return () => controls.stop();
  }, [inView, reduce]);

  return (
    <div className="gp-minds">
      <div className="gp-compare" ref={frame} style={{ "--pos": `${pos}%` } as CSSProperties}>
        {/* Designer view */}
        <div className="gp-pane gp-pane-design" aria-hidden="true">
          <span className="gp-pane-tag">Design · Figma</span>
          <div className="gp-wire">
            <div className="gp-wire-row"><i className="w-chip" /><i className="w-chip short" /></div>
            <i className="w-title" />
            <i className="w-line" /><i className="w-line" /><i className="w-line short" />
            <div className="gp-wire-row"><i className="w-src" /><i className="w-src" /></div>
            <i className="w-btn" />
            <span className="red r1">24</span><span className="red r2">16 radius</span><span className="red r3">Fraunces / 28</span><span className="red r4">AA 7.1:1</span>
            <div className="gp-swatches"><i /><i /><i /><i /><i /></div>
          </div>
        </div>
        {/* Engineer view */}
        <div className="gp-pane gp-pane-code" aria-hidden="true">
          <span className="gp-pane-tag">Shipped · React + TypeScript</span>
          <div className="gp-answer">
            <div className="gp-answer-meta"><span className="ok"><ShieldCheck size={12} /> High confidence</span><span>Payroll · Admin</span></div>
            <h4>How do I correct a missed deduction?</h4>
            <p>Open the employee&apos;s pay history, add a one-time deduction to the next run, and attach the adjustment reason for audit.</p>
            <p className="dim">Grounded in 3 approved articles.</p>
            <div className="gp-answer-src"><span><Check size={11} /> Payroll Guide 4.2</span><span><Check size={11} /> Deductions FAQ</span></div>
            <button type="button" tabIndex={-1}>Escalate to a specialist <ArrowUpRight size={13} /></button>
          </div>
          <pre className="gp-snippet"><code>{`<AnswerCard
  confidence="high"
  sources={citations}
  stream={sseTokens}
  onEscalate={toSalesforce}
/>`}</code></pre>
        </div>
        <div className="gp-compare-handle" aria-hidden="true"><span><MoveHorizontal size={18} /></span></div>
        <input className="gp-compare-range" type="range" min={0} max={100} value={Math.round(pos)}
          aria-label="Compare the design view and the shipped code view" aria-valuetext={`${Math.round(pos)}% design view`}
          onChange={(e) => { touched.current = true; setPos(Number(e.target.value)); }} />
      </div>
      <div className="gp-minds-captions">
        <div><b>The designer</b><span>Flows, hierarchy, tokens and WCAG contrast decided before a line of code.</span></div>
        <div><b>The engineer</b><span>Typed components, streamed tokens, citations and escalation, all tested.</span></div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section className="gp-about gp-light" id="about">
      <div className="gp-shell">
        <Reveal className="gp-label"><span>01</span> About</Reveal>
        <Manifesto />
        <div className="gp-about-grid">
          <Reveal className="gp-about-copy">
            <h2>One component. <em>Two minds.</em></h2>
            <p>
              At <strong>ValueLabs</strong> I lead contextual AI and frontend engineering for enterprise assistants: hybrid retrieval with BM25,
              vector search and reranking, MCP servers that connect real tools, and evaluation that checks persona isolation and confidence boundaries.
            </p>
            <p>
              Before that I spent years as a UI/UX and frontend engineer. So every AI feature I ship starts as a design decision and ends as tested code.
              Drag the slider to see both sides of the same answer card.
            </p>
            <ul className="gp-about-points">
              <li><Sparkles size={16} aria-hidden="true" /> Grounded answers with confidence and citations</li>
              <li><Sparkles size={16} aria-hidden="true" /> Accessible design systems, from Figma to React</li>
              <li><Sparkles size={16} aria-hidden="true" /> Python &amp; FastAPI services with clear failure paths</li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}><TwoMinds /></Reveal>
        </div>
      </div>
    </section>
  );
}
