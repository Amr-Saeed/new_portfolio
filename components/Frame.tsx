"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import Clock from "./Clock";
import Scr from "./Scr";
import { isOn, setSound, subscribe } from "@/lib/sound";

const nav = [["/", "Main"], ["/work", "Work"], ["/about", "About"], ["/contact", "Get in touch"]];

/** Corner furniture: thin top nav, bottom links, side caption and a ring cursor. */
export default function Frame() {
  const path = usePathname();
  const sound = useSyncExternalStore(subscribe, isOn, () => false);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (e.pointerType === "mouse") el.toggleAttribute("data-big", !!(e.target as Element).closest("a, button"));
    };
    const loop = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      el.style.transform = `translate(${x}px, ${y}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 px-5 pt-4">
        <nav className="label pointer-events-auto flex justify-between">
          {nav.map(([href, label]) => {
            const active = href === "/" ? path === "/" : path.startsWith(href);
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`navlink ${active ? "text-fg" : ""}`}><Scr intro={false}>{label}</Scr></Link>;
          })}
        </nav>
        {!path.startsWith("/work") && (
          <p className="mt-6 text-[13px] leading-tight font-semibold">amr saeed<br /><span className="font-normal text-dim">full-stack developer</span></p>
        )}
      </div>

      <p className="label pointer-events-none fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 [writing-mode:vertical-rl] sm:block">
        Cairo · Egypt · 30.04 N 31.24 E · © 2026 Amr Saeed
      </p>

      <footer className="label fixed inset-x-0 bottom-0 z-30 flex justify-between gap-4 px-5 pb-[max(14px,env(safe-area-inset-bottom))]">
        <a href="https://github.com/Amr-Saeed" target="_blank" rel="noreferrer"><Scr intro={false}>GitHub</Scr></a>
        <a href="https://linkedin.com/in/amr-saeed5" target="_blank" rel="noreferrer"><Scr intro={false}>LinkedIn</Scr></a>
        <button type="button" onClick={() => setSound(!sound)} aria-pressed={sound} className="label cursor-pointer"><Scr intro={false}>{`Sound ${sound ? "on" : "off"}`}</Scr></button>
        <span className="hidden sm:inline">Cairo <Clock /></span>
      </footer>

      <div ref={ring} className="ring" aria-hidden />
    </>
  );
}
