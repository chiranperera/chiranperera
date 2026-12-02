"use client";
/* Chrome — background field, nav, overlay menu, footer, page bar. */
import * as React from "react";
import { useNav } from "@/components/AppShell";
import { IArrowL, IClose } from "@/components/icons";
import { WORK, LINKS } from "@/lib/data";

export function Field() {
  return <div className="field" aria-hidden="true" />;
}

/* One consistent header for every route: logo top-left (fixed position),
   an icon-only back chevron BELOW the logo on inner pages (→ home), and the
   hamburger always top-right. No text labels. */
export function Header({ open = false, showBack = false, backTo = "home", backLabel = "Back" }: { open?: boolean; showBack?: boolean; backTo?: string; backLabel?: string }) {
  const { go, openMenu } = useNav();
  return (
    <header className="site-header">
      <div className="hdr-left">
        <a className="wordmark" href="/" onClick={(e) => { e.preventDefault(); go("home"); }}>CHIRAN<span className="dot">.</span></a>
        {showBack && (
          <button className="hdr-back" aria-label={backLabel} onClick={() => go(backTo)}><IArrowL s={17} /></button>
        )}
      </div>
      <button className="burger" aria-label="Open menu" aria-expanded={open} aria-controls="site-menu" onClick={openMenu}><span /><span /><span /></button>
    </header>
  );
}

export function Overlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { go } = useNav();
  const links: [string, string, string][] = [
    ["projects", "/projects", "Work"],
    ["studio", "/studio", "About"],
    ["cv", "/cv", "CV"],
    ["contact", "/contact", "Contact"],
  ];
  const firstRef = React.useRef<HTMLAnchorElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    addEventListener("keydown", onKey);
    const t = window.setTimeout(() => firstRef.current?.focus(), 60);
    return () => { removeEventListener("keydown", onKey); window.clearTimeout(t); };
  }, [open, onClose]);

  return (
    <div id="site-menu" className={`overlay${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-hidden={!open}>
      <div className="overlay-top">
        <a className="wordmark" href="/" onClick={(e) => { e.preventDefault(); onClose(); go("home"); }}>CHIRAN<span className="dot" style={{ color: "var(--accent)" }}>.</span></a>
        <button className="overlay-close" aria-label="Close menu" onClick={onClose}><IClose s={20} /></button>
      </div>
      <div className="overlay-body">
        <nav className="overlay-links">
          {links.map(([r, href, l], i) => (
            <a key={r} ref={i === 0 ? firstRef : undefined} href={href} onClick={(e) => { e.preventDefault(); onClose(); go(r); }}>
              {l}<span className="idx">0{i + 1}</span>
            </a>
          ))}
        </nav>
        <div className="overlay-side">
          <div className="blk">
            <h6>Get in touch</h6>
            <a href="/contact" onClick={(e) => { e.preventDefault(); onClose(); go("contact"); }}>Send a message</a>
          </div>
          <div className="blk">
            <h6>Based in</h6>
            <p>Sri Lanka · GMT+5:30</p>
          </div>
          <div className="blk">
            <h6>Selected work</h6>
            {WORK.map((w) => (
              <a key={w.slug} href={"/projects/" + w.slug} onClick={(e) => { e.preventDefault(); onClose(); go("case:" + w.slug); }}>{w.title}</a>
            ))}
          </div>
          <div className="blk">
            <h6>Verify me</h6>
            <a href={LINKS.ninetyNineAbout} target="_blank" rel="noopener noreferrer">99designs ↗</a>
            <a href={LINKS.behance} target="_blank" rel="noopener noreferrer">Behance ↗</a>
            {LINKS.linkedin && <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const { go } = useNav();
  const nav = (route: string) => (e: React.MouseEvent) => { e.preventDefault(); go(route); };
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="foot-cta">Open to UX/UI work.<br />Let&apos;s <em>talk</em>.</div>
            <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a className="btn btn-accent" href="/contact" onClick={nav("contact")}>Send a message <span className="arr">→</span></a>
              <a className="btn btn-outline" href="/cv" onClick={nav("cv")}>CV <span className="arr">↓</span></a>
            </div>
          </div>
          <div className="foot-col">
            <h6>Work</h6>
            <ul>
              {WORK.map((w) => <li key={w.slug}><a href={"/projects/" + w.slug} onClick={nav("case:" + w.slug)}>{w.title}</a></li>)}
              <li><a href="/studio" onClick={nav("studio")}>About</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h6>Verify me</h6>
            <ul>
              <li><a href={LINKS.ninetyNineAbout} target="_blank" rel="noopener noreferrer">99designs ↗</a></li>
              <li><a href={LINKS.behance} target="_blank" rel="noopener noreferrer">Behance ↗</a></li>
              {LINKS.linkedin && <li><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>}
              <li><a href={LINKS.sarisara} target="_blank" rel="noopener noreferrer">sarisaralanka.com ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bar">
          <span>© 2026 Chiran Perera — Sri Lanka</span>
          <span>UX research · UX/UI · Design systems</span>
        </div>
      </div>
    </footer>
  );
}
