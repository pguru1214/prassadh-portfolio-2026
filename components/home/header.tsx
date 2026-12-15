"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Magnetic, Scramble } from "./fx";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 30));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <a className="gp-skip" href="#main">Skip to content</a>
      <motion.div className="gp-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <header className={`gp-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <a className="gp-brand" href="#top" aria-label="Guru Prasad — back to top">
          <span className="gp-brand-mark">G<em>P</em></span>
          <span className="gp-brand-text"><b>Guru Prasad</b><small>AI Full Stack Engineer</small></span>
        </a>
        <nav className="gp-nav" aria-label="Primary">
          {NAV.map((n) => <a key={n.href} href={n.href}><Scramble text={n.label} /></a>)}
        </nav>
        <div className="gp-header-end">
          <span className="gp-status"><i aria-hidden="true" />Open to AI roles</span>
          <Magnetic><a className="gp-btn gp-btn-light gp-btn-sm" href="#contact">Let&apos;s build <ArrowUpRight size={15} aria-hidden="true" /></a></Magnetic>
          <button type="button" className="gp-menu-btn" aria-expanded={open} aria-controls="gp-mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="gp-mobile-nav"
            className="gp-mobile-nav"
            aria-label="Mobile"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {NAV.map((n, i) => (
              <motion.a key={n.href} href={n.href} onClick={() => setOpen(false)}
                initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                <small>0{i + 1}</small>{n.label}
              </motion.a>
            ))}
            <p>prassadh1994@gmail.com · Hyderabad, India</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
