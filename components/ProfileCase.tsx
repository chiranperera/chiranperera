"use client";
/* 99designs — one combined piece of work. No private client builds are
   shown: the public profile is the evidence, and every number and quote
   here can be checked there (read 2 Dec 2026). */
import * as React from "react";
import { NINETY_NINE as N, LINKS, WORK } from "@/lib/data";
import { Footer } from "@/components/chrome/Chrome";
import { NextWork } from "@/components/CaseStudy";

export default function ProfileCase() {
  const wi = WORK.findIndex((w) => w.slug === N.slug);
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  const stats: [string, string][] = [
    [N.rating, `Stars from ${N.reviews} client reviews`],
    [String(N.oneToOne), "One-to-one projects"],
    [String(N.contestsWon), "Design contests won"],
    [String(N.runnerUp), "Times runner-up"],
  ];
  return (
    <div className="case profile" style={{ "--accent": "#FFFFFF", "--accent-ink": "#0A0A0B", "--accent-soft": "rgba(255,255,255,.08)", "--accent-line": "rgba(255,255,255,.4)" } as React.CSSProperties}>
      <header className="case-hero profile-hero">
        <div className="media"><div className="ph" /><div className="profile-mark" aria-hidden="true">99</div></div>
        <div className="wrap inner">
          <span className="eyebrow"><span className="dot">●</span> Client design work — since {N.since}</span>
          <h1>{N.title}</h1>
          <p className="lead">{N.summary}</p>
          <div className="meta-bar">
            <div className="m"><div className="k">Role</div><div className="v">Designer · freelance</div></div>
            <div className="m"><div className="k">Clients</div><div className="v">Small businesses</div></div>
            <div className="m"><div className="k">Repeat clients</div><div className="v">{N.repeatClients}</div></div>
            <div className="m"><div className="k">Verify</div><div className="v accent"><a href={LINKS.ninetyNineAbout} target="_blank" rel="noopener noreferrer">Public profile ↗</a></div></div>
          </div>
        </div>
      </header>

      <section className="wrap">
        <div className="case-head"><span className="ix">01</span><h2>The record.</h2></div>
        <div className="stat-row">
          {stats.map(([big, lbl]) => <div className="s" key={lbl}><div className="big">{big}</div><div className="lbl">{lbl}</div></div>)}
        </div>
        <p className="step-lead" style={{ marginTop: 40 }}>What I design there</p>
        <div className="chips" style={{ marginTop: 14 }}>{N.categories.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
      </section>

      <section className="wrap">
        <div className="case-head"><span className="ix">02</span><h2>In clients&apos;<br />words.</h2></div>
        <div className="quotes">
          {N.quotes.map((q) => (
            <figure className="quote" key={q.who}>
              <blockquote>&ldquo;{q.text}&rdquo;</blockquote>
              <figcaption><strong>{q.who}</strong><span>99designs client · {q.when}</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="quote-src">Quoted word for word from my public 99designs profile, as shown on 2 December 2026. <a className="tlink" href={LINKS.ninetyNineAbout} target="_blank" rel="noopener noreferrer">Read all {N.reviews} reviews <span className="arr">↗</span></a></p>
      </section>

      <section className="wrap">
        <div className="case-head"><span className="ix">03</span><h2>Why no client<br />logos here.</h2></div>
        <div className="case-body">
          <div className="left">Client privacy</div>
          <div>
            <p>The work belongs to my clients, so I do not re-publish their files on this site. The designs I am allowed to show, and every review, live on my public profiles — anyone can check them there.</p>
            <div className="verify-row">
              <a className="btn btn-accent" href={LINKS.ninetyNine} target="_blank" rel="noopener noreferrer">99designs portfolio <span className="arr">↗</span></a>
              <a className="btn btn-outline" href={LINKS.behance} target="_blank" rel="noopener noreferrer">Behance — {N.behanceNote} <span className="arr">↗</span></a>
            </div>
          </div>
        </div>
      </section>

      <NextWork from={wi} />
      <Footer />
    </div>
  );
}
