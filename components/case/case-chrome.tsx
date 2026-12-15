"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { links, projects } from "../../lib/home-data";
import { Magnetic, Scramble } from "../home/fx";

/** Case studies in the same order as the home page; only those with a route. */
const routed = projects.filter((p) => p.route);

export function CaseHeader({ title, live }: { title: string; live?: string }) {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 30));
  return (
    <>
      <a className="gp-skip" href="#case-main">Skip to content</a>
      <motion.div className="gp-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <header className={`gp-header gp-case-header${scrolled ? " is-scrolled" : ""}`}>
        <a className="gp-case-back" href="/#work"><ArrowLeft size={16} aria-hidden="true" /> <Scramble text="All work" /></a>
        <a className="gp-brand" href="/" aria-label="Guru Prasad — home">
          <span className="gp-brand-mark">G<em>P</em></span>
          <span className="gp-brand-text"><b>Guru Prasad</b><small>{title} · Case study</small></span>
        </a>
        <div className="gp-header-end">
          {live && <a className="gp-btn gp-btn-ghost gp-btn-sm gp-case-live" href={live} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={15} aria-hidden="true" /><span className="gp-sr"> (opens in a new tab)</span></a>}
          <Magnetic><a className="gp-btn gp-btn-light gp-btn-sm" href={`mailto:${links.email}?subject=${encodeURIComponent(title + " case study")}`}>Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" /></a></Magnetic>
        </div>
      </header>
    </>
  );
}

export function CaseNext({ slug }: { slug: string }) {
  const i = routed.findIndex((p) => p.route === `/work/${slug}`);
  const next = routed[(i + 1) % routed.length];
  return (
    <section className="gp-case-next" aria-label="Next case study">
      <div className="gp-shell">
        <p className="gp-label light"><span>Next</span> Case study {next.index} / {String(projects.length).padStart(2, "0")}</p>
        <a href={next.route!} className={`gp-case-next-link tone-${next.tone}`}>
          <span className="gp-case-next-kind">{next.kind}</span>
          <span className="gp-case-next-title">{next.title}<ArrowUpRight aria-hidden="true" /></span>
          <span className="gp-case-next-bar" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function CaseFooter() {
  return (
    <footer className="gp-footer gp-case-footer">
      <div className="gp-shell gp-footer-row">
        <p>© 2026 Guru Prasad · Designed and engineered end to end.</p>
        <div className="gp-case-footer-links">
          <a href="/#work">All work</a><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={`mailto:${links.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}

/** Scroll-in choreography for case-study sections (works on every case layout). */
export function CaseMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".case-hero > *, .gp-ec-hero > *", { y: 40, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, delay: 0.1 });
      const blocks = gsap.utils.toArray<HTMLElement>(
        ".case-section-body > *, .case-overview-copy > *, .case-final, .gp-ec-block, .gp-ec-flow > li, .gp-ec-decisions > article",
      );
      ScrollTrigger.batch(blocks, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => gsap.fromTo(batch, { y: 46, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: "expo.out", stagger: 0.08, overwrite: true }),
      });
      gsap.set(blocks.filter((b) => b.getBoundingClientRect().top > window.innerHeight * 0.88), { autoAlpha: 0, y: 46 });
      gsap.utils.toArray<HTMLElement>(".product-shot img, .pulse-shot img, .ethiqly-shot img").forEach((img) => {
        gsap.fromTo(img, { scale: 1.06 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => ctx.revert();
  }, []);
  return null;
}

export function CaseRoute({ slug, title, live, className = "", children }: { slug: string; title: string; live?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`gp gp-case-route ${className}`}>
      <div className="gp-grain" aria-hidden="true" />
      <CaseHeader title={title} live={live} />
      <main className="case-route" id="case-main">{children}</main>
      <CaseNext slug={slug} />
      <CaseFooter />
      <CaseMotion />
    </div>
  );
}
