"use client";
import { useEffect, useRef, useState } from "react";
import { isBusy, pulse } from "@/lib/fx";

const glyphs = "▒▓░█/\\<>#_[]|:=+";

/**
 * Huge staggered headline. Each line scrambles into place when it scrolls into view,
 * and smears into liquid when hovered and now and then on its own.
 */
export default function Headline({
  lines, as: Tag = "h2", className = "", offsets = [0, 9, 3, 12],
}: { lines: string[]; as?: "h1" | "h2"; className?: string; offsets?: number[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [out, setOut] = useState(lines);
  const key = lines.join("|");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const src = key.split("|");
    const timers: number[] = [];
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      src.forEach((line, li) => {
        timers.push(window.setTimeout(() => {
          let f = 0;
          const id = window.setInterval(() => {
            f++;
            const done = f >= 22;
            setOut((prev) => {
              const next = [...prev];
              next[li] = done ? line : line.split("").map((c, i) =>
                c === " " || i < (f / 22) * line.length * 1.25 ? c : glyphs[Math.floor(Math.random() * glyphs.length)]).join("");
              return next;
            });
            if (done) clearInterval(id);
          }, 40);
          timers.push(id);
        }, li * 160));
      });
    }, { threshold: 0.3 });
    io.observe(el);
    const idle = window.setInterval(() => {
      const r = el.getBoundingClientRect();
      if (isBusy() || r.bottom < 0 || r.top > window.innerHeight) return;
      const spans = el.querySelectorAll<HTMLElement>(".line");
      pulse(spans[Math.floor(Math.random() * spans.length)]);
    }, 3600 + Math.random() * 1600);
    return () => {
      io.disconnect();
      clearInterval(idle);
      timers.forEach((t) => { clearTimeout(t); clearInterval(t); });
    };
  }, [key]);

  return (
    <Tag ref={ref} aria-label={lines.join(" ")} className={`display ${className}`}>
      {out.map((line, i) => (
        <span key={i} aria-hidden className="line" onPointerEnter={(e) => pulse(e.currentTarget)}
          style={{ marginLeft: `${offsets[i % offsets.length]}%` }}>
          {line}
        </span>
      ))}
    </Tag>
  );
}
