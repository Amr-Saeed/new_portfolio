let busy: HTMLElement | null = null;

/** Smears one headline line into liquid for under a second. Only one line at a time. */
export function pulse(line: HTMLElement) {
  if (busy || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const dm = document.getElementById("bfd");
  if (!dm) return;
  busy = line;
  const t0 = performance.now();
  const dir = Math.random() < 0.5 ? -1 : 1;
  line.style.filter = "url(#bendfx)";
  line.style.transform = `skewX(${dir * -16}deg) translateX(${dir * 2}%) scaleX(1.04)`;
  const step = (now: number) => {
    const k = Math.min(1, (now - t0) / 900);
    dm.setAttribute("scale", (140 * Math.sin(k * Math.PI)).toFixed(1));
    if (k < 1) requestAnimationFrame(step);
    else {
      line.style.filter = "";
      line.style.transform = "";
      dm.setAttribute("scale", "0");
      busy = null;
    }
  };
  requestAnimationFrame(step);
}
export const isBusy = () => busy !== null;
