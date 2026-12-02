import { ImageResponse } from "next/og";

export const alt = "Chiran Perera — UX/UI designer & product builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0B",
          color: "#FFFFFF",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, letterSpacing: 3 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: "#7700FF", display: "flex" }} />
          <span>CHIRAN PERERA</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 82, fontWeight: 700, lineHeight: 0.95, letterSpacing: -3 }}>
            UX/UI designer.
          </div>
          <div style={{ marginTop: 22, fontSize: 30, lineHeight: 1.3, color: "#C9C9CF", maxWidth: 950 }}>
            Research, design and build — Sarisara Lanka, live since Nov 2026. 99designs since 2016, 5.0 from 21 reviews.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#8A8A93" }}>
          <span>chiranperera.vercel.app</span>
          <span>Sri Lanka · GMT+5:30</span>
        </div>
      </div>
    ),
    size
  );
}
