"use client";
/* Home — short and checkable. Hero → three pieces of work → how I work +
   skills → verify me → contact. Written for reviewers on expert networks
   (micro1, Mercor) and hiring managers: who I am, proof, and how to check it. */
import * as React from "react";
import { NINETY_NINE } from "@/lib/data";
import { useNav } from "@/components/AppShell";
import { Footer } from "@/components/chrome/Chrome";
import { WorkList, ProcessGrid, SkillsGrid, VerifyGrid } from "@/components/Blocks";

export default function Home() {
  const { go } = useNav();
  const open = (route: string) => (e: React.MouseEvent) => { e.preventDefault(); go(route); };

  return (
    <div className="home" style={{ "--accent": "#7700FF", "--accent-ink": "#FFFFFF", "--accent-line": "rgba(119,0,255,.55)", "--accent-soft": "rgba(119,0,255,.12)" } as React.CSSProperties}>
      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero-bg" aria-hidden="true" />
        <div className="home-hero-copy">
          <span className="eyebrow"><span className="dot">●</span> UX/UI designer · Product builder · Sri Lanka, GMT+5:30</span>
          <h1>
            <span className="l1">Chiran Perera</span>
            <span className="l2">UX/UI</span>
            <span className="l3">designer<span className="hdot">.</span></span>
          </h1>
          <p className="home-hero-lead">I research, design and build digital products end to end. Since January 2025 I have designed and built <strong>Sarisara Lanka</strong> — a live travel platform for Sri Lanka — from the first interview to launch, with AI as my build partner. Since 2016 I have designed logos, brands, web pages and social packs for clients on 99designs.</p>
          <div className="home-hero-meta">
            <div><span>Focus</span><strong>UX/UI · Design systems · Brand</strong></div>
            <div><span>Spotlight</span><strong className="violet">Sarisara Lanka — live 11 Nov 2026</strong></div>
            <div><span>Client record</span><strong>99designs · {NINETY_NINE.rating} from {NINETY_NINE.reviews} reviews</strong></div>
          </div>
          <div className="home-hero-cta">
            <a className="btn btn-accent" href="/projects/sarisara-lanka" onClick={open("case:sarisara-lanka")}>Read the case study <span className="arr">→</span></a>
            <a className="btn btn-outline" href="/cv" onClick={open("cv")}>CV <span className="arr">↓</span></a>
            <a className="tlink" href="#verify">Verify me <span className="arr">↓</span></a>
          </div>
        </div>

        <div className="home-hero-media" aria-label="Sarisara Lanka on desktop and phone">
          <div className="home-browser">
            <div className="home-browser-bar" aria-hidden="true"><span /><span /><span /><em>sarisaralanka.com</em></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/sarisara/live/home-desktop.webp" alt="Sarisara Lanka homepage on desktop" width={1800} height={1125} />
          </div>
          <div className="home-phone">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/sarisara/live/home-mobile.webp" alt="Sarisara Lanka homepage on a phone" width={720} height={1558} />
          </div>
          <div className="home-founder">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/chiran-portrait.webp" alt="Chiran Perera" width={160} height={160} />
            <div><strong>Chiran Perera</strong><span>Research · Design · Build</span></div>
          </div>
        </div>
      </section>

      {/* 01 — WORK */}
      <section className="home-section" id="work">
        <div className="home-kicker"><span>01</span> Selected work</div>
        <div className="home-section-head">
          <h2>Three pieces of work.<br /><em>All of it checkable.</em></h2>
          <p>One live platform I designed and built end to end, one self-initiated concept, and client design work since 2016 with public reviews.</p>
        </div>
        <WorkList />
      </section>

      {/* 02 — HOW I WORK */}
      <section className="home-section" id="how">
        <div className="home-kicker"><span>02</span> How I work</div>
        <div className="home-section-head">
          <h2>Research first.<br /><em>Then design, then proof.</em></h2>
          <p>Each skill names the place in the work where you can see it.</p>
        </div>
        <ProcessGrid />
        <div style={{ marginTop: 26 }}><SkillsGrid /></div>
      </section>

      {/* 03 — VERIFY */}
      <section className="home-section" id="verify">
        <div className="home-kicker"><span>03</span> Verify me</div>
        <div className="home-section-head">
          <h2>Check it<br /><em>yourself.</em></h2>
          <p>These public pages carry my name and my work, so you can confirm this portfolio is mine.</p>
        </div>
        <VerifyGrid />
      </section>

      <Footer />
    </div>
  );
}
