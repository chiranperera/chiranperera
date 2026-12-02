"use client";
/* Portfolio pages: Work, About, Contact, CV. */
import * as React from "react";
import { LINKS, NINETY_NINE, SKILLS, TOOLS, EXPERIENCE, EDUCATION, WORK } from "@/lib/data";
import { useNav } from "@/components/AppShell";
import { Footer } from "@/components/chrome/Chrome";
import { WorkList, ProcessGrid, SkillsGrid, VerifyGrid, verifyLinks } from "@/components/Blocks";
import { IArrow } from "@/components/icons";

const PAGE_ACCENT = { "--accent": "#B78CFF", "--accent-ink": "#0A0A0B", "--accent-line": "rgba(183,140,255,.5)", "--accent-soft": "rgba(183,140,255,.1)" } as React.CSSProperties;

/* ---------- WORK ---------- */
export function WorkPage() {
  return (
    <div className="case" style={PAGE_ACCENT}>
      <section className="wrap page-hero" style={{ paddingBottom: 0 }}>
        <span className="eyebrow"><span className="dot">●</span> Selected work</span>
        <h1>Work<span style={{ color: "var(--accent)" }}>.</span></h1>
        <p className="lead">Three pieces, kept short on purpose: one live platform I designed and built end to end, one self-initiated concept, and my public client record on 99designs.</p>
      </section>
      <section className="wrap" style={{ paddingTop: 48 }}>
        <WorkList />
      </section>
      <Footer />
    </div>
  );
}

/* ---------- ABOUT ---------- */
export function StudioPage() {
  const { go } = useNav();
  return (
    <div className="case" style={PAGE_ACCENT}>
      <section className="wrap page-hero" style={{ paddingBottom: 0 }}>
        <span className="eyebrow"><span className="dot">●</span> About — Sri Lanka, GMT+5:30</span>
        <h1>Research,<br />design,<br /><span style={{ color: "var(--accent)" }}>build.</span></h1>
      </section>
      <section className="wrap">
        <div className="studio-two">
          <div className="story">
            <p>Hello — I&apos;m Chiran Perera, a UX/UI designer who also builds what he designs. Since January 2025 I have researched, designed, built and launched Sarisara Lanka, a two-sided travel platform for Sri Lanka, with Claude (Anthropic) as my AI build partner.</p>
            <p>I hold the whole problem in one head: the people, the flow, the interface and the rules behind it. I talk to the people who do the work first, write down why each decision was made, and test the result in a real browser before I call it done.</p>
            <p>I have designed for clients on 99designs since 2016 — logos and brand identities, social media packs, web pages, WordPress themes and icons — and I am rated {NINETY_NINE.rating} from {NINETY_NINE.reviews} reviews there. Before Sarisara I spent ten years in web production at HSBC — Web Associate (2012–2015), then Web Production Officer (2015–2022), running retail-banking websites, SharePoint builds and video publishing. I hold a BSc (Hons) in Information Technology from SLIIT, and have completed 5 of the 8 courses of the Google UX Design Professional Certificate on Coursera.</p>
            <div className="verify-row">
              <a className="btn btn-accent" href="/cv" onClick={(e) => { e.preventDefault(); go("cv"); }}>Read the CV <span className="arr">→</span></a>
              <a className="btn btn-outline" href="/contact" onClick={(e) => { e.preventDefault(); go("contact"); }}>Contact <span className="arr">→</span></a>
            </div>
          </div>
          <div className="portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/chiran-portrait.webp" alt="Chiran Perera" loading="lazy" />
          </div>
        </div>
      </section>
      <section className="wrap">
        <div className="case-head"><span className="ix">01</span><h2>How I<br />work.</h2></div>
        <ProcessGrid />
      </section>
      <section className="wrap">
        <div className="case-head"><span className="ix">02</span><h2>Skills &amp;<br />tools.</h2></div>
        <SkillsGrid />
      </section>
      <section className="wrap">
        <div className="case-head"><span className="ix">03</span><h2>Verify<br />me.</h2></div>
        <VerifyGrid />
      </section>
      <Footer />
    </div>
  );
}

/* ---------- CONTACT ----------
   Sends through Web3Forms (free, no server needed) when
   NEXT_PUBLIC_WEB3FORMS_KEY is set on Vercel. Without it, the form hands
   the message to the visitor's email app (if NEXT_PUBLIC_CONTACT_EMAIL is
   set) and always offers 99designs / LinkedIn as other ways to reach me. */
const W3F_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";
const formOn = !!(W3F_KEY || LINKS.email);

export function ContactPage() {
  const [state, setState] = React.useState<"idle" | "sending" | "sent" | "error" | "fallback">("idle");
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (String(data.get("botcheck") || "")) return; // spam trap
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const topic = String(data.get("topic") || "");
    const message = String(data.get("message") || "");
    if (W3F_KEY) {
      setState("sending");
      try {
        const r = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: W3F_KEY, subject: `Portfolio message — ${topic}`, from_name: "chiranperera portfolio", name, email, topic, message }),
        });
        const j = await r.json().catch(() => ({}));
        setState(r.ok && j.success !== false ? "sent" : "error");
      } catch { setState("error"); }
      return;
    }
    if (LINKS.email) {
      const subject = encodeURIComponent(`Portfolio message — ${topic}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`);
      window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
    }
    setState("fallback");
  };
  const others = (
    <>
      <a href={LINKS.ninetyNine} target="_blank" rel="noopener noreferrer">Message me on 99designs ↗</a>
      {LINKS.linkedin && <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
      {LINKS.email && <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>}
    </>
  );
  return (
    <div className="case" style={PAGE_ACCENT}>
      <section className="wrap page-hero">
        <div className="contact-grid">
          <div>
            <span className="eyebrow"><span className="dot">●</span> Open to UX/UI work · remote</span>
            <h1 className="big" style={{ marginTop: 22 }}>Let&apos;s<br /><em>talk.</em></h1>
            <div className="contact-info">
              <div className="blk"><h6>Based in</h6><p>Sri Lanka · GMT+5:30</p></div>
              <div className="blk"><h6>Other ways to reach me</h6><div className="contact-links">{others}</div></div>
              <div className="blk"><h6>Verify me</h6>
                <div className="contact-links">
                  {verifyLinks().slice(0, 3).map((r) => <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer">{r.label} ↗</a>)}
                </div>
              </div>
            </div>
          </div>
          {formOn ? (
            <form className="form" onSubmit={onSubmit}>
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
              <div className="fld"><label htmlFor="name">Name</label><input id="name" name="name" required autoComplete="name" placeholder="Your name" /></div>
              <div className="fld"><label htmlFor="email">Email</label><input id="email" name="email" required type="email" autoComplete="email" placeholder="you@company.com" /></div>
              <div className="fld"><label htmlFor="topic">About</label>
                <select id="topic" name="topic">
                  <option>UX/UI design work</option>
                  <option>Design evaluation or review</option>
                  <option>Design system</option>
                  <option>Something else</option>
                </select>
              </div>
              <div className="fld"><label htmlFor="message">Message</label><textarea id="message" name="message" required placeholder="A few lines about the role or project…" /></div>
              {state === "sent" && <div className="sent" role="status"><IArrow s={15} /> Thank you — your message has been sent. I will reply by email.</div>}
              {state === "error" && <div className="sent err" role="alert">The message could not be sent just now. Please use one of the other ways on this page.</div>}
              {state === "fallback" && (
                <div className="sent" role="status">
                  Your email app should open with the message ready to send. 
                  You can also reach me here: <span className="contact-links inline">{others}</span>
                </div>
              )}
              {state !== "sent" && (
                <button className="btn btn-accent" type="submit" disabled={state === "sending"} style={{ justifyContent: "center" }}>
                  {state === "sending" ? "Sending…" : <>Send message <span className="arr">→</span></>}
                </button>
              )}
            </form>
          ) : (
            <div className="form contact-panel">
              <h2>Message me directly</h2>
              <p>The quickest way to reach me today is through my 99designs profile — press “Message” on the page. Every review and project there is public, so you can check my work at the same time.</p>
              <a className="btn btn-accent" href={LINKS.ninetyNine} target="_blank" rel="noopener noreferrer" style={{ justifyContent: "center" }}>Message me on 99designs <span className="arr">↗</span></a>
              {LINKS.linkedin && <a className="btn btn-outline" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" style={{ justifyContent: "center" }}>Message me on LinkedIn <span className="arr">↗</span></a>}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}

/* ---------- CV ----------
   One page. Light paper sheet on screen, plain black on white in print.
   "Download PDF" serves /cv/chiran-perera-cv.pdf, printed from this page. */
export function CVPage() {
  const sari = WORK[0];
  return (
    <div className="cv-wrap" style={{ "--accent": "#7700FF", "--accent-ink": "#FFFFFF" } as React.CSSProperties}>
      <div className="cv-actions no-print">
        <a className="btn btn-accent" href="/cv/chiran-perera-cv.pdf" download>Download PDF <span className="arr">↓</span></a>
        <button className="btn btn-outline" type="button" onClick={() => window.print()}>Print</button>
      </div>
      <article className="cv" aria-label="Curriculum vitae — Chiran Perera">
        <header className="cv-head">
          <div>
            <h1>Chiran Perera</h1>
            <p className="cv-role">UX/UI designer · Product builder</p>
          </div>
          <ul className="cv-contact">
            <li>Sri Lanka · GMT+5:30 · remote</li>
            <li><a href="https://chiranperera.vercel.app">chiranperera.vercel.app</a></li>
            <li><a href={LINKS.ninetyNineAbout}>99designs.com/profiles/chiranperera</a></li>
            <li><a href={LINKS.behance}>behance.net/chiran-perera</a></li>
            {LINKS.linkedin && <li><a href={LINKS.linkedin}>{LINKS.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</a></li>}
            {LINKS.email && <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>}
          </ul>
        </header>

        <section>
          <h2>Summary</h2>
          <p>UX/UI designer who researches, designs and builds. I designed and built Sarisara Lanka, a live two-sided travel platform for Sri Lanka, end to end — user research, flows for four user groups, a full design system with 384 custom icons, development and launch — working daily with Claude (Anthropic) as an AI build partner. Brand, graphic and social designer for clients on 99designs since 2016, rated {NINETY_NINE.rating} from {NINETY_NINE.reviews} reviews.</p>
        </section>

        <section>
          <h2>Experience</h2>
          {EXPERIENCE.map((x) => (
            <div className="cv-item" key={x.what + x.where}>
              <div className="cv-item-head"><strong>{x.what} — {x.where}</strong><span>{x.when}</span></div>
              <p>{x.detail}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Selected work</h2>
          <div className="cv-item">
            <div className="cv-item-head"><strong>Sarisara Lanka — {sari.external?.label}</strong><span>Jan 2025 – present</span></div>
            <ul>
              <li>Interviewed licensed guides, drivers and a 30-year guide lecturer; four research findings changed the product (e.g. trip subtotals instead of per-line prices).</li>
              <li>Designed the flows for travellers, guides, service partners and the team; the itinerary builder; the trip page; the partner side.</li>
              <li>Built the design system (palette with WCAG AA contrast pairs, components, 384 icons in 25 groups) and the brand around it: name, logo, voice, The Sarisara Journal and social post templates.</li>
              <li>Designed money safety as a feature: price locked at deposit, 14-day claim window, admin-approved monthly pay run; ran the first full payout test (15 problems found and fixed).</li>
              <li>AI in the product (AI-readable fact cards on every public page, an email helper with clear limits) and in the process (3,054 of 3,086 commits written with Claude, all under my review).</li>
            </ul>
          </div>
          <div className="cv-item">
            <div className="cv-item-head"><strong>VOLT Home Energy — concept project (self-initiated)</strong><span>2025</span></div>
            <p>Brand, design system and website for a home-battery concept, with three working prototypes: a scripted AI sizing assistant, an appliance calculator and a bill-based sizing flow. Live demo: volt-solar-three.vercel.app</p>
          </div>
        </section>

        <section>
          <h2>Education</h2>
          {EDUCATION.map((e) => (
            <div className="cv-item cv-edu" key={e.what}>
              <div className="cv-item-head"><strong>{e.what}</strong><span>{e.when}</span></div>
              <p>{e.courses ? `Completed: ${e.courses.join(" · ")}` : e.where}</p>
            </div>
          ))}
        </section>

        <section className="cv-two">
          <div>
            <h2>Skills</h2>
            <ul className="cv-skills">{SKILLS.map((s) => <li key={s.title}>{s.title}</li>)}</ul>
          </div>
          <div>
            <h2>Tools</h2>
            <ul className="cv-skills">{TOOLS.map(([t]) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>
      </article>
    </div>
  );
}
