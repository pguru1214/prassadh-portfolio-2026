"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, ArrowUpRight, AtSign, Check, Copy, Briefcase, GitBranch, Mail, Sparkle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { links, timeline, toolsA, toolsB } from "../../lib/home-data";
import { Magnetic, Reveal } from "./fx";

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 55%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section className="gp-exp" id="experience">
      <div className="gp-shell gp-exp-grid">
        <div className="gp-exp-intro">
          <Reveal className="gp-label light"><span>04</span> Experience</Reveal>
          <Reveal as="header" delay={0.05}><h2>git log <span className="gp-flag">--career</span></h2></Reveal>
          <Reveal delay={0.1}><p>From UI/UX and frontend craft to leading AI engineering. Every role added a layer to the stack.</p></Reveal>
          <Reveal delay={0.15} className="gp-exp-term" >
            <code><span>$</span> git log --oneline --graph</code>
            <code className="dim"><GitBranch size={13} aria-hidden="true" /> 6.6+ years · 2 companies · 6+ AI apps</code>
          </Reveal>
        </div>
        <ol className="gp-log" ref={list}>
          <motion.span className="gp-log-line" style={reduce ? { scaleY: 1 } : { scaleY: draw }} aria-hidden="true" />
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.hash} className="gp-log-entry" delay={i * 0.05}>
              <span className={`gp-log-node${i === 0 ? " is-head" : ""}`} aria-hidden="true" />
              <div className="gp-log-head"><code className="hash">{t.hash}</code><span className="branch">{t.branch}</span><time>{t.period}</time></div>
              <h3>{t.company}</h3>
              <p className="gp-log-role">{t.role} · {t.place}</p>
              <ul className="gp-commits">
                {t.commits.map(([type, msg]) => <li key={type + msg}><code>{type}:</code> {msg}</li>)}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Toolkit() {
  const row = (items: string[], reverse = false) => (
    <div className={`gp-marquee${reverse ? " is-reverse" : ""}`}>
      <div className="gp-marquee-track">
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1 ? true : undefined}>
            {items.map((t) => <li key={t}><Sparkle size={12} aria-hidden="true" />{t}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
  return (
    <section className="gp-tools gp-light" aria-label="Toolkit">
      <div className="gp-shell gp-tools-head">
        <Reveal className="gp-label"><span>05</span> Toolkit</Reveal>
        <Reveal delay={0.05}><p>The tools behind the work, across AI, backend, frontend and design.</p></Reveal>
      </div>
      {row(toolsA)}
      {row(toolsB, true)}
    </section>
  );
}

function IstClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return <span>{time ?? "—"} IST</span>;
}

const SUBJECT = "Portfolio enquiry for Guru Prasad";
const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${links.email}&su=${encodeURIComponent(SUBJECT)}`;

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(links.email); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch {}
  };
  return { copied, copy };
}

/** Contact options that work with or without a desktop mail app. */
function ReachOut() {
  const [open, setOpen] = useState(false);
  const { copied, copy } = useCopy();
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const onDown = (e: PointerEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    const t = window.setTimeout(() => wrap.current?.querySelector<HTMLElement>(".gp-reach a")?.focus(), 60);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onDown); };
  }, [open]);

  return (
    <div className="gp-reach-wrap" ref={wrap}>
      <Magnetic strength={0.35}>
        <button ref={btn} type="button" className="gp-orb" aria-expanded={open} aria-controls="gp-reach" onClick={() => setOpen((o) => !o)}>
          <span>Start a<br />conversation</span>{open ? <X size={26} aria-hidden="true" /> : <ArrowUpRight size={26} aria-hidden="true" />}
        </button>
      </Magnetic>
      <AnimatePresence>
        {open && (
          <motion.div id="gp-reach" className="gp-reach" role="group" aria-label="Ways to contact Guru Prasad"
            initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
            <p className="gp-reach-title">How would you like to reach me?</p>
            <a href={GMAIL} target="_blank" rel="noopener noreferrer"><Mail size={18} aria-hidden="true" /><span><b>Write in Gmail</b><small>Opens a new message in your browser</small></span><ArrowUpRight size={15} aria-hidden="true" /></a>
            <a href={`mailto:${links.email}?subject=${encodeURIComponent(SUBJECT)}`}><AtSign size={18} aria-hidden="true" /><span><b>Use my mail app</b><small>Outlook, Apple Mail and others</small></span><ArrowUpRight size={15} aria-hidden="true" /></a>
            <button type="button" onClick={copy}>{copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}<span><b>{copied ? "Copied!" : "Copy email address"}</b><small>{links.email}</small></span></button>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer"><Briefcase size={18} aria-hidden="true" /><span><b>Message on LinkedIn</b><small>Opens my profile</small></span><ArrowUpRight size={15} aria-hidden="true" /></a>
            <span className="gp-sr" aria-live="polite">{copied ? "Email address copied" : ""}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Contact() {
  const { copied, copy } = useCopy();
  return (
    <section className="gp-contact" id="contact">
      <div className="gp-contact-bg" aria-hidden="true"><div className="gp-aurora a1" /><div className="gp-aurora a2" /><div className="gp-dotgrid" /></div>
      <div className="gp-shell gp-contact-inner">
        <Reveal className="gp-label light"><span>06</span> Contact</Reveal>
        <Reveal as="header" delay={0.05}><h2>Building an AI product? <em>Let&apos;s make it feel human.</em></h2></Reveal>
        <Reveal delay={0.1}><p>I&apos;m open to Senior AI Engineer and AI Full Stack Engineer roles, building useful products from model integration to production interfaces.</p></Reveal>
        <Reveal delay={0.15} className="gp-contact-actions">
          <ReachOut />
          <div className="gp-contact-list">
            <div className="gp-contact-email">
              <a href={GMAIL} target="_blank" rel="noopener noreferrer">{links.email}</a>
              <button type="button" onClick={copy} aria-label="Copy email address">{copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}</button>
              <span className="gp-sr" aria-live="polite">{copied ? "Email address copied" : ""}</span>
            </div>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
            <p><span className="gp-live" aria-hidden="true" /> Hyderabad, India · <IstClock /></p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="gp-footer">
      <div className="gp-shell gp-footer-row">
        <p>© 2026 Guru Prasad · Designed and engineered end to end.</p>
        <a href="#top" className="gp-totop">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
      <p className="gp-footer-name" aria-hidden="true"><span>Guru</span> <em>Prasad</em></p>
    </footer>
  );
}
