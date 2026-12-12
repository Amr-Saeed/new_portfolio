"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const glyphs = "▒▓░█/\\<>#_[]|:=+";

/** The main column. Handles the page change: scramble and collapse, navigate, open out. */
export default function Shell({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const path = usePathname();
  const router = useRouter();
  const busy = useRef(false);

  useEffect(() => {
    const m = ref.current!;
    busy.current = false;
    m.classList.remove("leaving");
    m.classList.add("entering");
    const t = setTimeout(() => m.classList.remove("entering"), 700);
    return () => clearTimeout(t);
  }, [path]);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || href === path || calm) return;
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      const m = ref.current!;
      m.classList.add("leaving");
      const nodes = [...m.querySelectorAll<HTMLElement>(".display .line, .wlist a, .scr")]
        .map((el) => el.firstChild as Text | null).filter((n): n is Text => !!n && n.nodeType === 3)
        .map((n) => [n, n.nodeValue ?? ""] as const);
      const iv = setInterval(() => nodes.forEach(([n, o]) => { n.nodeValue = o.split("").map((c) => (c === " " ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join(""); }), 55);
      setTimeout(() => { clearInterval(iv); router.push(href); }, 480);
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [path, router]);

  return <main ref={ref} className="relative z-10 px-5">{children}</main>;
}
