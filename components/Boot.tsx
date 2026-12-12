"use client";
import { useEffect, useState } from "react";
import Clock from "./Clock";
import { setSound } from "@/lib/sound";

const glyphs = "▒▓░█/\\<>#_[]|:=+";
const NAME = "amr saeed";
const OK = ["REACT, NEXT, NEST", "DATA, APIS, PEOPLE", "SCHEMA × QUERY", "THE PRODUCT PICKS THE TOOLS"];

/** Terminal-style intro. Shown once per browser session. */
export default function Boot() {
  const [show, setShow] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [tick, setTick] = useState(0);
  const [name, setName] = useState(NAME);
  const [date, setDate] = useState("");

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

  useEffect(() => {
    if (!show || !ready || leaving) return;
    const enter = () => {
      setLeaving(true);
      setSound(true);
      try { sessionStorage.setItem("booted", "1"); } catch {}
      setTimeout(() => setShow(false), 800);
    };
    const key = (e: KeyboardEvent) => e.key === "Enter" && enter();
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", enter);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("pointerdown", enter); };
  }, [show, ready, leaving]);

  if (!show) return null;
  return (
    <div className={`fixed inset-0 z-[60] bg-black transition-opacity duration-700 ${leaving ? "opacity-0" : ""}`}>
      <div className="label absolute top-4 left-5">Time on reality<br />{date}</div>
      <div className="label absolute top-4 right-5 text-right"><Clock ms /><br />UTC+02:00</div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
        <h1 aria-label={NAME} className="font-serif-display text-[clamp(40px,7vw,96px)] leading-none">{name}</h1>
        <div className="flex h-6 w-[190px] items-center border border-white/40">
          <div className="h-full bg-white/90" style={{ width: `${pct}%` }} />
        </div>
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
