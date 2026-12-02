"use client";
/* Custom cursor (dot + ring). Disabled under touch and reduced-motion. */
import * as React from "react";

export function Cursor() {
  React.useEffect(() => {
    if (innerWidth < 700 || navigator.maxTouchPoints > 0 || matchMedia("(hover: none)").matches || matchMedia("(pointer: coarse)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dot = document.createElement("div"); dot.className = "cursor-dot";
    const ring = document.createElement("div"); ring.className = "cursor-ring";
    document.body.append(dot, ring);
    const SEL = "a,button,.tlink,.wi,.filter,.pager button,.nav-arrows button,.burger,input,select,textarea,[role=button]";
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, id: number;
    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; dot.style.left = mx + "px"; dot.style.top = my + "px"; };
    const loop = () => { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.left = rx + "px"; ring.style.top = ry + "px"; id = requestAnimationFrame(loop); };
    id = requestAnimationFrame(loop);
    const over = (e: MouseEvent) => { const t = e.target as Element; if (t.closest && t.closest(SEL)) ring.classList.add("hot"); };
    const out = (e: MouseEvent) => { const t = e.target as Element; if (t.closest && t.closest(SEL)) ring.classList.remove("hot"); };
    addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    return () => { cancelAnimationFrame(id); removeEventListener("mousemove", move); document.removeEventListener("mouseover", over); document.removeEventListener("mouseout", out); dot.remove(); ring.remove(); };
  }, []);
  return null;
}
