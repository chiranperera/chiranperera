"use client";
/* Shared blocks used on Home, About, Work and Contact — one source each,
   so the three pieces of work, the skills and the "verify me" links can
   never drift apart between pages. */
import * as React from "react";
import { WORK, LINKS, NINETY_NINE, PROCESS, SKILLS, TOOLS } from "@/lib/data";
import { useNav } from "@/components/AppShell";

export function WorkList() {
  const { go } = useNav();
  return (
    <div className="worklist">
      {WORK.map((w) => (
        <article className={`wl${w.slug === "sarisara-lanka" ? " spot" : ""}`} key={w.slug}>
          <a className="wl-media" href={"/projects/" + w.slug} onClick={(e) => { e.preventDefault(); go("case:" + w.slug); }} aria-label={`${w.title} — open`}>
            {w.img
              /* eslint-disable-next-line @next/next/no-img-element */
              ? <img src={w.img} alt={`${w.title} — screenshot`} loading="lazy" />
              : (
                <div className="wl-type" aria-hidden="true">
                  <span className="big">{NINETY_NINE.rating}</span>
                  <span className="sub">from {NINETY_NINE.reviews} client reviews</span>
                  <span className="row">{NINETY_NINE.oneToOne} one-to-one projects · {NINETY_NINE.contestsWon} contests won · since 2016</span>
                </div>
              )}
            {w.badge && <span className="wl-badge">{w.badge}</span>}
          </a>
          <div className="wl-body">
            <span className="wl-kicker"><span className="n">{w.num}</span>{w.kicker}</span>
            <h3>{w.title}</h3>
            <p>{w.summary}</p>
            <ul className="wl-tags">{w.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="wl-cta">
              <a className="btn btn-outline" href={"/projects/" + w.slug} onClick={(e) => { e.preventDefault(); go("case:" + w.slug); }}>
                {w.slug === "sarisara-lanka" ? "Read the case study" : w.slug === "99designs" ? "See the record" : "See the project"} <span className="arr">→</span>
              </a>
              {w.external && <a className="tlink" href={w.external.href} target="_blank" rel="noopener noreferrer">{w.external.label} <span className="arr">↗</span></a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProcessGrid() {
  return (
    <div className="process">
      {PROCESS.map(([n, t, d]) => <div className="st" key={n}><div className="n">{n}</div><h4>{t}</h4><p>{d}</p></div>)}
    </div>
  );
}

export function SkillsGrid() {
  return (
    <>
      <div className="skills">
        {SKILLS.map((s) => (
          <div className="skill" key={s.title}>
            <h4>{s.title}</h4>
            <p>{s.body}</p>
            <span className="proof">Evidence: {s.proof}</span>
          </div>
        ))}
      </div>
      <div className="tools" style={{ marginTop: 26 }}>
        {TOOLS.map(([t, r]) => <div className="tool" key={t}><span className="t">{t}</span><span className="r">{r}</span></div>)}
      </div>
    </>
  );
}

/* Public places a reviewer can open to confirm the work is mine. */
export function verifyLinks() {
  const rows: { label: string; detail: string; href: string }[] = [
    { label: "99designs profile", detail: `${NINETY_NINE.rating} from ${NINETY_NINE.reviews} reviews · member since 2016`, href: LINKS.ninetyNineAbout },
    { label: "Behance", detail: NINETY_NINE.behanceNote, href: LINKS.behance },
  ];
  if (LINKS.linkedin) rows.push({ label: "LinkedIn", detail: "Career history", href: LINKS.linkedin });
  rows.push(
    { label: "Sarisara Lanka (live)", detail: "sarisaralanka.com · live since 11 Nov 2026", href: LINKS.sarisara },
    { label: "VOLT demo (live)", detail: "Concept project (self-initiated)", href: LINKS.volt },
    { label: "GitHub", detail: "Source of this portfolio", href: LINKS.github + "/chiranperera" },
  );
  return rows;
}

export function VerifyGrid() {
  return (
    <div className="verify">
      {verifyLinks().map((r) => (
        <a className="vf" key={r.label} href={r.href} target="_blank" rel="noopener noreferrer">
          <span className="t">{r.label} <span className="arr">↗</span></span>
          <span className="d">{r.detail}</span>
        </a>
      ))}
    </div>
  );
}
