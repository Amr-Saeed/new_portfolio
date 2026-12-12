// Ambient sound. If a track exists at /audio/theme.mp3 it plays that on a loop;
// otherwise a generated drone plays. Starts only after a click or key press (browser rule).
const TRACK = "/audio/theme.mp3";
const TRACK_VOLUME = 0.5;

let ctx: AudioContext | null = null;
let gain: GainNode | null = null;
let el: HTMLAudioElement | null = null;
let checked = false;
let haveTrack = false;
let on = false;
const subs = new Set<() => void>();

export const isOn = () => on;
export const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};
const publish = (next: boolean) => { on = next; subs.forEach((f) => f()); };

function buildDrone() {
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

function fade(audio: HTMLAudioElement, to: number, done?: () => void) {
  const id = setInterval(() => {
    audio.volume = Math.max(0, Math.min(1, audio.volume + (to > audio.volume ? 0.03 : -0.03)));
    if (Math.abs(audio.volume - to) < 0.03) {
      audio.volume = to;
      clearInterval(id);
      done?.();
    }
  }, 50);
}

export async function setSound(next: boolean) {
  if (next && !checked) {
    checked = true;
    try {
      const r = await fetch(TRACK, { method: "HEAD" });
      haveTrack = r.ok && (r.headers.get("content-type") ?? "").startsWith("audio");
    } catch {}
  }

  if (haveTrack) {
    if (!el) { el = new Audio(TRACK); el.loop = true; el.volume = 0; }
    if (next) { await el.play().catch(() => {}); fade(el, TRACK_VOLUME); }
    else fade(el, 0, () => el?.pause());
    publish(next);
    return;
  }

  if (next && !ctx) buildDrone();
  if (!ctx || !gain) return;
  ctx.resume();
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.linearRampToValueAtTime(next ? 0.05 : 0, ctx.currentTime + 1.2);
  publish(next);
}
