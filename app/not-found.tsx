import type { Metadata } from "next";
import type * as React from "react";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="case" style={{ "--accent": "#7700FF" } as React.CSSProperties}>
      <section className="wrap page-hero" style={{ minHeight: "70vh" }}>
        <span className="eyebrow"><span className="dot" style={{ color: "var(--accent)" }}>●</span> 404</span>
        <h1>Lost<span style={{ color: "var(--accent)" }}>.</span></h1>
        <p className="lead">That page doesn&apos;t exist. The good stuff is one click away.</p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 36 }}>
          <a className="btn btn-accent" href="/">Back to home <span className="arr">→</span></a>
          <a className="btn btn-outline" href="/projects">See the work <span className="arr">→</span></a>
        </div>
      </section>
    </div>
  );
}
