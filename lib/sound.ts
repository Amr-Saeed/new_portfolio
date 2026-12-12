// Generated ambient drone. Starts only after a click or key press (browser rule).
let ctx: AudioContext | null = null;
let gain: GainNode | null = null;
let on = false;
const subs = new Set<() => void>();

export const isOn = () => on;
export const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};

function build() {
  ctx = new AudioContext();
  gain = ctx.createGain();
  gain.gain.value = 0;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 420;
  const lfo = ctx.createOscillator();
  const depth = ctx.createGain();
  lfo.frequency.value = 0.07;
  depth.gain.value = 220;
  lfo.connect(depth).connect(filter.frequency);
  lfo.start();
  for (const [freq, detune] of [[55, -6], [82.4, 5], [110, 0]] as const) {
    const o = ctx.createOscillator();
    o.type = "sawtooth";
    o.frequency.value = freq;
    o.detune.value = detune;
    o.connect(filter);
    o.start();
  }
  filter.connect(gain).connect(ctx.destination);
}

export function setSound(next: boolean) {
  if (next && !ctx) build();
  if (!ctx || !gain) return;
  ctx.resume();
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.linearRampToValueAtTime(next ? 0.05 : 0, ctx.currentTime + 1.2);
  on = next;
  subs.forEach((f) => f());
}
