"use client";
import { useEffect, useRef } from "react";

const glyphs = "▒▓░█/\\<>#_[]|:=+";

/** Text that scrambles into place when it appears and again when its link or button is hovered. */
export default function Scr({ children, className, intro = true }: { children: string; className?: string; intro?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const node = el?.firstChild as Text | null;
    if (!el || !node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0, to = 0;
    const run = (ms = 380) => {
      clearInterval(id);
      let f = 0;
      const n = Math.max(6, Math.floor(ms / 40));
      id = window.setInterval(() => {
        f++;
        node.nodeValue = f >= n ? children : children.split("").map((c, i) => (c === " " || i < (f / n) * children.length ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join("");
        if (f >= n) clearInterval(id);
      }, 40);
    };
    const host = el.closest("a, button") ?? el;
    const hover = () => run();
    host.addEventListener("pointerenter", hover);
    host.addEventListener("focus", hover);
    let io: IntersectionObserver | undefined;
    if (intro) {
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io?.disconnect();
        to = window.setTimeout(() => run(520), Math.random() * 350);
      }, { threshold: 0.2 });
      io.observe(el);
    }
    return () => {
      clearInterval(id); clearTimeout(to); io?.disconnect();
      host.removeEventListener("pointerenter", hover);
      host.removeEventListener("focus", hover);
      node.nodeValue = children;
    };
  }, [children, intro]);

  return <span ref={ref} className={className}>{children}</span>;
}
