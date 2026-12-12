"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";

/**
 * Stacked titles on a fixed stage. The page scrolls natively; the list follows with a lag
 * and bends more the further a title is from the middle of the screen.
 */
export default function WorkList() {
  const [hover, setHover] = useState<number | null>(null);
  const ul = useRef<HTMLUListElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = ul.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setHeight = () => { document.body.style.height = `${list.offsetHeight}px`; };
    setHeight();
    window.addEventListener("resize", setHeight);

    let sm = window.scrollY, vel = 0, mx = 0, my = 0, cx = 0, cy = 0, t = 0, raf = 0;
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener("pointermove", move);
    const wd = [...document.querySelectorAll<SVGFEDisplacementMapElement>(".wd")];
    const wt = [...document.querySelectorAll<SVGFETurbulenceElement>(".wt")];
    const base = [16, 38, 70];

    const loop = () => {
      t += 0.004;
      const prev = sm;
      sm += (window.scrollY - sm) * (calm ? 1 : 0.085);
      vel = vel * 0.86 + Math.abs(sm - prev) * 0.14;
      list.style.transform = `translate3d(0, ${-sm}px, 0)`;
      const vh = window.innerHeight;
      const boost = 0.5 + Math.min(1.6, vel * 0.35);
      items.current.forEach((li, i) => {
        if (!li) return;
        const o = (li.offsetTop + li.offsetHeight / 2 - sm - vh / 2) / (vh / 2);
        const a = Math.abs(o);
        if (a > 1.6) { li.style.visibility = "hidden"; return; }
        li.style.visibility = "visible";
        const tier = calm ? 0 : a < 0.4 ? 0 : a < 0.65 ? 1 : a < 0.9 ? 2 : 3;
        li.style.transform = calm ? "" : `skewX(${(-o * a * 16).toFixed(2)}deg) scaleX(${(1 + 0.12 * a * a).toFixed(3)})`;
        li.style.filter = tier ? `url(#wf${tier})` : "none";
        const ca = 1.2 + 8 * a * a;
        links.current[i]!.style.textShadow = `${ca.toFixed(1)}px 0 #ff2e9acc, ${(-ca).toFixed(1)}px 0 #2ee6ffcc, 0 0 ${22 + a * 20}px #ffffff55`;
      });
      wd.forEach((d, k) => d.setAttribute("scale", (base[k % 3] * boost).toFixed(1)));
      wt.forEach((n) => n.setAttribute("baseFrequency", `${0.006 + Math.sin(t) * 0.002} ${0.02 + Math.cos(t * 1.3) * 0.005}`));
      cx += (mx - cx) * 0.14; cy += (my - cy) * 0.14;
      if (card.current) card.current.style.transform = `translate(${cx + 24}px, ${cy + 18}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", setHeight);
      document.body.style.height = "";
    };
  }, []);

  const p = hover === null ? null : projects[hover];
  return (
    <section className="stage" aria-label="Projects">
      <h1 className="sr-only">Work</h1>
      <ul ref={ul} className="wlist">
        {projects.map((proj, i) => (
          <li key={proj.slug} ref={(el) => { items.current[i] = el; }}>
            <Link ref={(el) => { links.current[i] = el; }} href={`/work/${proj.slug}`} className="display"
              onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(i)} onBlur={() => setHover(null)}>
              {proj.name}
            </Link>
          </li>
        ))}
      </ul>

      <p className="label pointer-events-none absolute right-5 bottom-11 left-5 flex justify-between">
        <span>{String(projects.length).padStart(2, "0")} projects</span>
        <span>Scroll · click to open</span>
      </p>

      <div ref={card} aria-hidden className={`pointer-events-none fixed top-0 left-0 z-40 transition-opacity duration-200 ${p ? "opacity-100" : "opacity-0"}`}>
        {p && (
          <>
            <span className="mb-1 inline-block bg-black px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-hot uppercase">{p.type}</span>
            <div className="h-[110px] w-[170px] overflow-hidden border border-white/25 p-2.5 font-mono text-[9px] leading-snug tracking-wider text-fg/80 uppercase"
              style={{ background: `radial-gradient(circle at ${30 + (hover ?? 0) * 11}% 35%, hsl(${(hover ?? 0) * 58 + 30} 70% 45% / .75), #0a0a0a 70%)` }}>
              {p.stack}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
