/** Shared SVG filters: three strengths for the work list, one for headline swirls. */
export default function Filters() {
  const wf = (id: string, seed: number) => (
    <filter id={id} x="-10%" y="-40%" width="120%" height="180%">
      <feTurbulence className="wt" type="fractalNoise" baseFrequency="0.006 0.02" numOctaves={2} seed={seed} result="n" />
      <feDisplacementMap className="wd" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  );
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      {wf("wf1", 4)}{wf("wf2", 7)}{wf("wf3", 9)}
      <filter id="bendfx" x="-20%" y="-60%" width="140%" height="220%">
        <feTurbulence type="fractalNoise" baseFrequency="0.004 0.035" numOctaves={2} seed={11} result="n" />
        <feDisplacementMap id="bfd" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
