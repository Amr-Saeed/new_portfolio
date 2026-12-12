"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { colors, shapes } from "@/lib/shapes";

const vertexShader = /* glsl */ `
  attribute vec3 aColor;
  uniform float uAngle, uAspect, uScale, uSize, uBreath, uSwirl, uTilt;
  uniform vec2 uOffset, uMouse;
  varying vec3 vColor;
  varying float vDepth;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  void main() {
    vec3 p = position * uBreath;
    float r = length(p.xz);
    float a = uAngle * (1.0 + uSwirl * 0.9 / (0.35 + r));
    float c = cos(a), s = sin(a);
    vec3 q = vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s);
    float C = cos(uTilt), S = sin(uTilt);
    q = vec3(q.x, q.y * C - q.z * S, q.y * S + q.z * C);
    float d = 3.6 - q.z;
    vec2 xy = q.xy * 2.4 / d * uScale;
    xy.x /= uAspect;
    xy += uOffset;
    vec2 f = (xy - uMouse) * vec2(uAspect, 1.);
    float l = length(f);
    if (l < .25) xy += normalize(f + .0001) * (.25 - l) * .5;
    gl_Position = vec4(xy, 0., 1.);
    float h = hash(position);
    gl_PointSize = uSize * (0.35 + h * h * 1.6) / d;
    vColor = aColor;
    vDepth = clamp(.6 + q.z * .35, .15, 1.);
  }
`;

const fragmentShader = /* glsl */ `
  precision mediump float;
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vDepth;
  void main() {
    float d = length(gl_PointCoord - .5);
    if (d > .5) discard;
    float a = smoothstep(.5, .1, d);
    gl_FragColor = vec4(vColor * vDepth, a * vDepth * uOpacity);
  }
`;

type Look = { shape: string; scale: number; opacity: number; swirl: number; tilt: number; speed: number };
const looks: Record<string, Look> = {
  home: { shape: "galaxy", scale: 1.05, opacity: 1.4, swirl: 1, tilt: 1.15, speed: 0.04 },
  work: { shape: "dust", scale: 1, opacity: 0.55, swirl: 0.2, tilt: 0.3, speed: 0.02 },
  about: { shape: "cloud", scale: 1, opacity: 0.7, swirl: 0.4, tilt: 0.25, speed: 0.025 },
  contact: { shape: "burst", scale: 1, opacity: 0.9, swirl: 0.5, tilt: 0.2, speed: 0.03 },
};

function Points({ look, home }: { look: Look; home: boolean }) {
  const [count] = useState(() => (window.innerWidth < 700 ? 8000 : 22000));
  const [calm] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const geometry = useRef<THREE.BufferGeometry>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const cache = useRef<Record<string, Float32Array>>({});
  const state = useRef({ angle: 0, breath: 1, breathTarget: 1, mouse: new THREE.Vector2(9, 9), pan: new THREE.Vector2() });

  const start = useMemo(() => Float32Array.from({ length: count * 3 }, () => (Math.random() - 0.5) * 6), [count]);
  const tint = useMemo(() => colors(count), [count]);
  const uniforms = useMemo(
    () => ({
      uAngle: { value: 0 }, uAspect: { value: 1 }, uScale: { value: 1 }, uSize: { value: 8 }, uBreath: { value: 1 },
      uSwirl: { value: 1 }, uTilt: { value: 0.3 }, uOpacity: { value: 0.9 },
      uOffset: { value: new THREE.Vector2() }, uMouse: { value: new THREE.Vector2(9, 9) },
    }),
    [],
  );

  useEffect(() => {
    const s = state.current;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      s.mouse.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
    };
    // hold to breathe in, release to let it out
    const down = (e: PointerEvent) => {
      if (home && !(e.target as Element).closest("a, button")) s.breathTarget = 0.55;
    };
    const up = () => {
      if (s.breathTarget < 1) s.breath = 1.6;
      s.breathTarget = 1;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [home]);

  useFrame(({ size, viewport }, delta) => {
    if (!geometry.current || !material.current) return;
    const s = state.current;
    const target = (cache.current[look.shape] ??= shapes[look.shape](count));
    const attr = geometry.current.attributes.position as THREE.BufferAttribute;
    const cur = attr.array as Float32Array;
    for (let i = 0; i < cur.length; i++) {
      cur[i] += (target[i] - cur[i]) * (calm ? 1 : 0.04 + (Math.floor(i / 3) % 9) * 0.006);
    }
    attr.needsUpdate = true;

    if (!calm) s.angle += delta * look.speed * 6;
    s.breath += (s.breathTarget - s.breath) * 0.09;
    s.pan.x += ((s.mouse.x < 5 ? s.mouse.x : 0) * 0.04 - s.pan.x) * 0.05;
    s.pan.y += ((s.mouse.y < 5 ? s.mouse.y : 0) * 0.04 - s.pan.y) * 0.05;

    const u = material.current.uniforms;
    const wide = size.width / size.height > 1.1;
    u.uAngle.value = s.angle + window.scrollY * 0.0007;
    u.uAspect.value = size.width / size.height;
    u.uScale.value = look.scale * (wide ? 1 : Math.min(1, (size.width / size.height) * 1.3));
    u.uBreath.value = s.breath;
    u.uSwirl.value = look.swirl;
    u.uTilt.value += (look.tilt - u.uTilt.value) * 0.05;
    u.uOpacity.value += (look.opacity - u.uOpacity.value) * 0.05;
    u.uOffset.value.copy(s.pan);
    u.uSize.value = 6.5 * viewport.dpr;
    u.uMouse.value.copy(s.mouse);
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry ref={geometry}>
        <bufferAttribute attach="attributes-position" args={[start, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[tint, 3]} />
      </bufferGeometry>
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader}
        transparent depthTest={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function PointCloud() {
  const path = usePathname();
  const key = path === "/" ? "home" : path.startsWith("/work") ? "work" : path.startsWith("/about") ? "about" : "contact";
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas dpr={[1, 2]} gl={{ antialias: false }}>
        <Points look={looks[key]} home={key === "home"} />
      </Canvas>
    </div>
  );
}
