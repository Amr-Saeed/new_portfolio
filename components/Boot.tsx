"use client";
import { useCallback, useEffect, useState } from "react";
import Clock from "./Clock";
import { setSound } from "@/lib/sound";

const glyphs = "▒▓░█/\\<>#_[]|:=+";
const NAME = "AMR SAEED";
const OK = ["REACT, NEXT, NEST", "DATA, APIS, PEOPLE", "SCHEMA × QUERY", "THE PRODUCT PICKS THE TOOLS"];

/** Terminal-style intro. Shown once per browser session. Leave with the button or the Enter key. */
export default function Boot() {
  const [show, setShow] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [tick, setTick] = useState(0);
  const [name, setName] = useState(NAME);
  const [date, setDate] = useState("");
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("READY");

  useEffect(() => {
    try { if (sessionStorage.getItem("booted")) setShow(false); } catch {}
    setDate(new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" }));
  }, []);

  useEffect(() => {
    if (!show) return;
    let t = 0;
    const id = setInterval(() => { t++; setTick(t); if (t >= 44) clearInterval(id); }, 100);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const g = calm ? 0 : window.setInterval(() => {
      setName(NAME.split("").map((c) => (c === " " || Math.random() > 0.35 ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join(""));
    }, 90);
    const settle = window.setTimeout(() => { if (g) clearInterval(g); setName(NAME); }, 2600);
    return () => { clearInterval(id); if (g) clearInterval(g); clearTimeout(settle); };
  }, [show]);

  const ready = tick >= 42;
  const pct = Math.max(0, Math.min(100, Math.round(((tick - 20) / 20) * 100)));

  // the button says READY, and scrambles into ENTER while hovered
  useEffect(() => {
    if (!ready) return;
    const target = hover ? "ENTER" : "READY";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setLabel(target); return; }
    let f = 0;
    const id = setInterval(() => {
      f++;
      setLabel(f >= 8 ? target : target.split("").map((c, i) => (i < (f * target.length) / 8 ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join(""));
      if (f >= 8) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [hover, ready]);

  const enter = useCallback(() => {
    if (!ready || leaving) return;
    setLeaving(true);
    setSound(true);
    try { sessionStorage.setItem("booted", "1"); } catch {}
    setTimeout(() => setShow(false), 800);
  }, [ready, leaving]);

  useEffect(() => {
    if (!show) return;
    const key = (e: KeyboardEvent) => e.key === "Enter" && enter();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [show, enter]);

  if (!show) return null;
  return (
    <div className={`fixed inset-0 z-[60] bg-black transition-opacity duration-700 ${leaving ? "pointer-events-none opacity-0" : ""}`}>
      <div className="label absolute top-4 left-5">Time on reality<br />{date}</div>
      <div className="label absolute top-4 right-5 text-right"><Clock ms /><br />UTC+02:00</div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
        <h1 aria-label={NAME} className="font-serif-display text-[clamp(40px,7vw,96px)] leading-none tracking-[0.04em]">{name}</h1>
        <div className="flex h-6 w-[190px] items-center border border-white/40">
          <div className="h-full bg-white/90" style={{ width: `${pct}%` }} />
        </div>
        <button type="button" onClick={enter} aria-label="Enter the site" tabIndex={ready ? 0 : -1}
          onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}
          onFocus={() => setHover(true)} onBlur={() => setHover(false)}
          className={`fill flex cursor-pointer items-center gap-3.5 border border-white/40 px-[26px] py-3 font-mono text-[11px] tracking-[0.24em] transition-opacity duration-700 hover:border-fg ${ready ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <span>{label}</span><i className="arr not-italic">→</i>
        </button>
        <p className="label">Headphones recommended</p>
      </div>

      <pre className="label absolute bottom-4 left-5 max-w-[calc(100%-40px)] overflow-hidden text-[10px] leading-[1.7] whitespace-pre-wrap">
        {tick >= 2 && `AMR@PORTFOLIO:~$ ./BOOT --EXPERIENCE\n`}
        {OK.map((l, i) => tick >= 6 + i * 4 && `[ OK ] ${l}\n`)}
        {tick >= 20 && `[${"█".repeat(Math.round(pct / 5)).padEnd(20, "░")}] ${String(pct).padStart(3, " ")}%\n`}
        {ready && `[ OK ] READY — PRESS ENTER\n`}
        {leaving && `[ >> ] ENTERING AMR SAEED`}
      </pre>
    </div>
  );
}
