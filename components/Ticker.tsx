"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "@/lib/projects";

const glyphs = "▒▓░█/\\<>#_[]|:=+";

/** Small caption that cycles through projects, scrambling between each. */
export default function Ticker() {
  const [i, setI] = useState(0);
  const [mask, setMask] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setI((v) => (v + 1) % projects.length);
      setMask(1);
      setTimeout(() => setMask(0), 350);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  const p = projects[i];
  const scr = (s: string) => (mask ? s.split("").map((c) => (c === " " || Math.random() > 0.5 ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join("") : s);
  return (
    <Link href={`/work/${p.slug}`} className="label block leading-relaxed hover:text-fg">
      {scr(p.name)}<br />{scr(p.type)}<br />2026
    </Link>
  );
}
