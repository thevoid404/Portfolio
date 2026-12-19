"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/providers/ThemeProvider";
import { siteConfig } from "@/config/site-data";
import { cn } from "@/lib/utils";

type ModeId = "engineering" | "research" | "collaborations";

type Point3D = { x: number; y: number; z: number };
type ColorSpec = { rgb: string; baseAlpha: number };

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseDriftVx: number;
  baseDriftVy: number;
  baseRadius: number;
  colorIndex: 0 | 1 | 2 | 3;
  idleDepth: number;
  depth: number;
  oscPhaseX: number;
  oscPhaseY: number;
  oscFreqX: number;
  oscFreqY: number;
  oscAmp: number;
  stiffness: number;
};

const PARTICLE_COUNT = 640;
const RELEASE_DELAY_MS = 1200;
const REPULSE_RADIUS = 65;
const LINE_DIST = 26;
const LINE_DIST_SQ = LINE_DIST * LINE_DIST;
const FOCAL_LENGTH = 460;
const DEPTH_BUCKETS = 5;
const MORPH_STRIDE = 211; // coprime with 640 (gcd(211, 640) = 1)

// Preserved soft, airy sage-emerald & muted mint-slate tones (no harsh dark dots)
const LIGHT_PALETTE: readonly ColorSpec[] = [
  { rgb: "16, 110, 82", baseAlpha: 0.36 },
  { rgb: "74, 122, 104", baseAlpha: 0.30 },
  { rgb: "16, 185, 129", baseAlpha: 0.34 },
  { rgb: "6, 95, 70", baseAlpha: 0.50 },
];

const DARK_PALETTE: readonly ColorSpec[] = [
  { rgb: "140, 185, 165", baseAlpha: 0.34 },
  { rgb: "52, 211, 153", baseAlpha: 0.36 },
  { rgb: "16, 185, 129", baseAlpha: 0.26 },
  { rgb: "110, 231, 183", baseAlpha: 0.52 },
];

// Restrained 2.5D bucket alpha multipliers (back -> front: 0.58x -> 1.0x)
const BUCKET_ALPHA_FACTORS = Array.from(
  { length: DEPTH_BUCKETS },
  (_, b) => 0.58 + (b / (DEPTH_BUCKETS - 1)) * 0.42
);

function buildFillTable(palette: readonly ColorSpec[]): string[][] {
  return palette.map((c) =>
    BUCKET_ALPHA_FACTORS.map(
      (f) => `rgba(${c.rgb}, ${(c.baseAlpha * f).toFixed(3)})`
    )
  );
}

const LIGHT_FILLS = buildFillTable(LIGHT_PALETTE);
const DARK_FILLS = buildFillTable(DARK_PALETTE);

const TABS: { id: ModeId; index: string; label: string }[] = [
  { id: "engineering", index: "01", label: "Engineering" },
  { id: "research", index: "02", label: "Research" },
  { id: "collaborations", index: "03", label: "Collaborations" },
];

const MODE_CTA: Record<ModeId, { label: string; href: string }> = {
  engineering: {
    label: "Reach out for engineering & builds",
    href: `mailto:${siteConfig.emails.work}?subject=Engineering%20Role%20%2F%20Project`,
  },
  research: {
    label: "Collaborate on AI & ML research",
    href: `mailto:${siteConfig.emails.primary}?subject=AI%20%26%20Research%20Collaboration`,
  },
  collaborations: {
    label: "Start a project or collaboration",
    href: `mailto:${siteConfig.emails.hello}?subject=Project%20Collaboration`,
  },
};

/** Deterministic bell-curve jitter in [-1, 1] for crisp sculptural thickness */
function seededJitter(seed: number): number {
  const r1 = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  const r2 = Math.sin(seed * 269.5 + 183.3) * 43758.5453;
  const u1 = r1 - Math.floor(r1);
  const u2 = r2 - Math.floor(r2);
  return u1 + u2 - 1;
}

type CubicBezier2D = [
  [number, number],
  [number, number],
  [number, number],
  [number, number],
];

function evalCubic(
  seg: CubicBezier2D,
  t: number
): { x: number; y: number; dx: number; dy: number } {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  const [p0, p1, p2, p3] = seg;
  const x =
    mt2 * mt * p0[0] +
    3 * mt2 * t * p1[0] +
    3 * mt * t2 * p2[0] +
    t2 * t * p3[0];
  const y =
    mt2 * mt * p0[1] +
    3 * mt2 * t * p1[1] +
    3 * mt * t2 * p2[1] +
    t2 * t * p3[1];
  const dx =
    3 * mt2 * (p1[0] - p0[0]) +
    6 * mt * t * (p2[0] - p1[0]) +
    3 * t2 * (p3[0] - p2[0]);
  const dy =
    3 * mt2 * (p1[1] - p0[1]) +
    6 * mt * t * (p2[1] - p1[1]) +
    3 * t2 * (p3[1] - p2[1]);
  return { x, y, dx, dy };
}

/** Sample a chain of cubic Bezier curves evenly by arc length with ribbon + Z thickness */
function sampleBezierBrace(
  curves: CubicBezier2D[],
  count: number,
  ribbonWidth: number,
  zDepth: number,
  seedStart: number
): Point3D[] {
  const stepsPerSeg = 48;
  const samples: { x: number; y: number; nx: number; ny: number; s: number }[] =
    [];
  let totalLen = 0;
  let prevX = curves[0][0][0];
  let prevY = curves[0][0][1];

  curves.forEach((seg) => {
    for (let i = 0; i <= stepsPerSeg; i += 1) {
      const t = i / stepsPerSeg;
      const pt = evalCubic(seg, t);
      const len = Math.hypot(pt.x - prevX, pt.y - prevY);
      totalLen += len;
      prevX = pt.x;
      prevY = pt.y;
      const dLen = Math.hypot(pt.dx, pt.dy) || 1;
      samples.push({
        x: pt.x,
        y: pt.y,
        nx: -pt.dy / dLen,
        ny: pt.dx / dLen,
        s: totalLen,
      });
    }
  });

  const out: Point3D[] = [];
  const halfRibbon = ribbonWidth * 0.5;
  let cursor = 0;
  for (let i = 0; i < count; i += 1) {
    const targetS = (i / (count - 1)) * totalLen;
    while (cursor < samples.length - 1 && samples[cursor].s < targetS) {
      cursor += 1;
    }
    const sm = samples[cursor];
    const across = seededJitter(seedStart + i * 3) * halfRibbon;
    const z = seededJitter(seedStart + i * 3 + 1) * zDepth;
    out.push({
      x: sm.x + sm.nx * across,
      y: sm.y + sm.ny * across,
      z,
    });
  }
  return out;
}

/**
 * 01 Engineering — Sculptural `{ • • • }` (Curly Braces + 3 Core Dots)
 * Left brace (235 dots) + Right brace (235 dots) + 3 center spheres (57, 56, 57 = 170 dots).
 */
function buildEngineering25D(scale: number): Point3D[] {
  const s = scale;
  const ribbon = 11.5 * s;
  const zThick = 10 * s;

  // Well-proportioned typographic left curly brace `{` (height ~176s, total width ~205s)
  const leftCurves: CubicBezier2D[] = [
    // Top curl curving inward to vertical stem
    [
      [-60 * s, -88 * s],
      [-76 * s, -88 * s],
      [-82 * s, -72 * s],
      [-82 * s, -52 * s],
    ],
    // Upper vertical stem pinching sharply out to left peak
    [
      [-82 * s, -52 * s],
      [-82 * s, -22 * s],
      [-88 * s, -8 * s],
      [-104 * s, 0],
    ],
    // Left peak curving back into lower vertical stem
    [
      [-104 * s, 0],
      [-88 * s, 8 * s],
      [-82 * s, 22 * s],
      [-82 * s, 52 * s],
    ],
    // Bottom curl
    [
      [-82 * s, 52 * s],
      [-82 * s, 72 * s],
      [-76 * s, 88 * s],
      [-60 * s, 88 * s],
    ],
  ];

  const leftBrace = sampleBezierBrace(leftCurves, 235, ribbon, zThick, 17);
  const rightBrace = leftBrace.map((p) => ({ x: -p.x, y: p.y, z: -p.z }));

  // 3 Center Ellipsis Nodes `• • •` (57, 56, 57 = 170 dots)
  const centers = [
    { cx: -34 * s, count: 57 },
    { cx: 0, count: 56 },
    { cx: 34 * s, count: 57 },
  ];
  const dotR = 10.5 * s;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const dots: Point3D[] = [];

  centers.forEach(({ cx, count }, groupIdx) => {
    for (let i = 0; i < count; i += 1) {
      // Uniform-ish Fibonacci sphere surface + subtle fill
      const yNorm = 1 - (i / (count - 1)) * 2;
      const rSlice = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
      const theta = golden * i;
      const fill = 0.72 + (Math.abs(seededJitter(500 + groupIdx * 99 + i)) * 0.28);
      const r = dotR * fill;
      dots.push({
        x: cx + Math.cos(theta) * rSlice * r,
        y: yNorm * r,
        z: Math.sin(theta) * rSlice * r + (groupIdx === 1 ? 8 * s : -4 * s),
      });
    }
  });

  return [...leftBrace, ...rightBrace, ...dots].slice(0, PARTICLE_COUNT);
}

/**
 * 02 Research — Minimalist 3-Layer Neural Network (3 -> 4 -> 2)
 * 9 crisp hollow-ring + core nodes (44 dots each = 396 dots) +
 * 20 clean synaptic pathways stopping well outside node perimeters (244 dots).
 */
function buildResearch25D(scale: number): Point3D[] {
  const s = scale;
  const layers: { x: number; z: number; ys: number[] }[] = [
    { x: -86 * s, z: -12 * s, ys: [-58 * s, 0, 58 * s] },
    { x: 0, z: 14 * s, ys: [-76 * s, -25 * s, 25 * s, 76 * s] },
    { x: 86 * s, z: -8 * s, ys: [-34 * s, 34 * s] },
  ];

  const nodeRadius = 13 * s;
  const ringDots = 32;
  const coreDots = 12;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const points: Point3D[] = [];
  let seed = 101;

  // 9 crisp circular nodes (44 * 9 = 396 dots)
  layers.forEach((layer) => {
    layer.ys.forEach((ny) => {
      // Crisp hollow ring perimeter
      for (let i = 0; i < ringDots; i += 1) {
        const a = (i / ringDots) * Math.PI * 2;
        const rJ = seededJitter(seed++) * (1.1 * s);
        points.push({
          x: layer.x + Math.cos(a) * (nodeRadius + rJ),
          y: ny + Math.sin(a) * (nodeRadius + rJ),
          z: layer.z + seededJitter(seed++) * (2.5 * s),
        });
      }
      // Subtle dense center core
      for (let i = 0; i < coreDots; i += 1) {
        const r = Math.sqrt((i + 0.5) / coreDots) * (4.6 * s);
        const a = i * golden;
        points.push({
          x: layer.x + Math.cos(a) * r,
          y: ny + Math.sin(a) * r,
          z: layer.z + 2 * s,
        });
      }
    });
  });

  // 20 clean synaptic pathways (12 left->center + 8 center->right), stopping at perimeter margin
  const edges: [Point3D, Point3D][] = [];
  for (const y0 of layers[0].ys) {
    for (const y1 of layers[1].ys) {
      edges.push([
        { x: layers[0].x, y: y0, z: layers[0].z },
        { x: layers[1].x, y: y1, z: layers[1].z },
      ]);
    }
  }
  for (const y1 of layers[1].ys) {
    for (const y2 of layers[2].ys) {
      edges.push([
        { x: layers[1].x, y: y1, z: layers[1].z },
        { x: layers[2].x, y: y2, z: layers[2].z },
      ]);
    }
  }

  const remaining = PARTICLE_COUNT - points.length; // 244
  const margin = nodeRadius + 4.5 * s;
  const basePerEdge = Math.floor(remaining / edges.length); // 12
  let extra = remaining - basePerEdge * edges.length; // 4

  edges.forEach(([a, b]) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dy, dz) || 1;
    const tStart = margin / len;
    const tEnd = 1 - margin / len;
    const count = basePerEdge + (extra > 0 ? 1 : 0);
    if (extra > 0) extra -= 1;

    for (let i = 0; i < count; i += 1) {
      const f = count === 1 ? 0.5 : i / (count - 1);
      const t = tStart + (tEnd - tStart) * f;
      points.push({
        x: a.x + dx * t,
        y: a.y + dy * t,
        z: a.z + dz * t,
      });
    }
  });

  return points.slice(0, PARTICLE_COUNT);
}

/**
 * 03 Collaborations — Refined 2.5D Interlocking Dual Rings
 * Two overlapping sculptural rings (320 dots each = 640), centered at x = +-40s,
 * radius ~66s, band thickness ~12.5s, tilted oppositely so they genuinely interlock in depth.
 */
function buildCollaborations25D(scale: number): Point3D[] {
  const s = scale;
  const perRing = PARTICLE_COUNT / 2; // 320
  const radius = 66 * s;
  const bandHalf = 6.25 * s; // 12.5s total band width
  const zHalf = 4 * s;
  const offset = 40 * s;

  const configs = [
    { cx: -offset, tiltY: (18 * Math.PI) / 180, tiltX: (12 * Math.PI) / 180 },
    { cx: offset, tiltY: (-18 * Math.PI) / 180, tiltX: (-12 * Math.PI) / 180 },
  ];

  const points: Point3D[] = [];
  let seed = 211;

  configs.forEach(({ cx, tiltY, tiltX }) => {
    const cosY = Math.cos(tiltY);
    const sinY = Math.sin(tiltY);
    const cosX = Math.cos(tiltX);
    const sinX = Math.sin(tiltX);

    for (let i = 0; i < perRing; i += 1) {
      const t = (i / perRing) * Math.PI * 2;
      const rJ = seededJitter(seed++) * bandHalf;
      const rr = radius + rJ;
      const x0 = Math.cos(t) * rr;
      const y0 = Math.sin(t) * rr;
      const z0 = seededJitter(seed++) * zHalf;

      // Tilt around X then Y so top/bottom crossings genuinely interlock in 2.5D depth
      const y1 = y0 * cosX - z0 * sinX;
      const z1 = y0 * sinX + z0 * cosX;
      const x2 = x0 * cosY + z1 * sinY;
      const z2 = -x0 * sinY + z1 * cosY;

      points.push({ x: cx + x2, y: y1, z: z2 });
    }
  });

  return points.slice(0, PARTICLE_COUNT);
}

/** Permute point array with coprime stride so transitions stream organically */
function permutePoints(pts: Point3D[]): Point3D[] {
  const out = new Array<Point3D>(pts.length);
  for (let i = 0; i < pts.length; i += 1) {
    out[i] = pts[(i * MORPH_STRIDE) % pts.length];
  }
  return out;
}

function createParticles(w: number, h: number): Particle[] {
  const pad = 18;
  return Array.from({ length: PARTICLE_COUNT }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.2 + Math.random() * 0.34;
    const roll = Math.random();
    const colorIndex: 0 | 1 | 2 | 3 =
      roll < 0.38 ? 0 : roll < 0.72 ? 1 : roll < 0.88 ? 2 : 3;
    const idleDepth = 0.25 + Math.random() * 0.68;
    return {
      x: pad + Math.random() * Math.max(10, w - pad * 2),
      y: pad + Math.random() * Math.max(10, h - pad * 2),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      baseDriftVx: Math.cos(angle) * speed,
      baseDriftVy: Math.sin(angle) * speed,
      baseRadius: 1.5 + Math.random() * 0.8,
      colorIndex,
      idleDepth,
      depth: idleDepth,
      oscPhaseX: Math.random() * Math.PI * 2,
      oscPhaseY: Math.random() * Math.PI * 2,
      oscFreqX: 4.2 + Math.random() * 3.4,
      oscFreqY: 4.2 + Math.random() * 3.4,
      oscAmp: 1.1 + Math.random() * 0.8,
      stiffness: 0.028 + Math.random() * 0.02,
    };
  });
}

export function HeroParticleField() {
  const { theme } = useTheme();
  const [pinnedMode, setPinnedMode] = useState<ModeId | null>(null);
  const [hoverMode, setHoverMode] = useState<ModeId | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeMode = hoverMode ?? pinnedMode;

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const activeModeRef = useRef<ModeId | null>(null);
  const themeRef = useRef<"light" | "dark">(theme);
  const reducedMotionRef = useRef(false);
  const releaseTimerRef = useRef<number | null>(null);
  const inViewRef = useRef(true);
  const pointerRef = useRef<{
    x: number;
    y: number;
    nx: number;
    ny: number;
    active: boolean;
  }>({
    x: -9999,
    y: -9999,
    nx: 0,
    ny: 0,
    active: false,
  });

  const drawStaticRef = useRef<(() => void) | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const targetsRef = useRef<Record<ModeId, Point3D[]> | null>(null);
  const sizeRef = useRef<{ w: number; h: number; shapeScale: number }>({
    w: 0,
    h: 0,
    shapeScale: 1,
  });

  useEffect(() => {
    activeModeRef.current = activeMode;
    if (reducedMotionRef.current) {
      drawStaticRef.current?.();
    }
  }, [activeMode]);

  useEffect(() => {
    themeRef.current = theme;
    if (reducedMotionRef.current) {
      drawStaticRef.current?.();
    }
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reducedMotionRef.current = mq.matches;
      setReducedMotion(mq.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    return () => {
      if (releaseTimerRef.current !== null) {
        window.clearTimeout(releaseTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = canvasBoxRef.current;
    const root = containerRef.current;
    if (!canvas || !box || !root) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number | null = null;
    let lastTime = performance.now();
    let elapsed = 0;
    let smoothTiltX = 0;
    let smoothTiltY = 0;

    // Preallocated bucket lists for back-to-front painter's order
    const buckets: number[][] = Array.from({ length: DEPTH_BUCKETS * 4 }, () => []);

    const rebuildSize = () => {
      const rect = box.getBoundingClientRect();
      const w = Math.max(160, Math.round(rect.width));
      const h = Math.max(220, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fit crisp 2.5D sculptures comfortably inside desktop and mobile viewports
      const shapeScale = Math.min(w / 260, h / 245, 1.15);
      sizeRef.current = { w, h, shapeScale };

      targetsRef.current = {
        engineering: permutePoints(buildEngineering25D(shapeScale)),
        research: permutePoints(buildResearch25D(shapeScale)),
        collaborations: permutePoints(buildCollaborations25D(shapeScale)),
      };

      if (particlesRef.current.length !== PARTICLE_COUNT) {
        particlesRef.current = createParticles(w, h);
      } else {
        particlesRef.current.forEach((p) => {
          p.x = Math.min(Math.max(p.x, 12), w - 12);
          p.y = Math.min(Math.max(p.y, 12), h - 12);
        });
      }
    };

    const projectPoint = (
      pt: Point3D,
      cx: number,
      cy: number,
      cosY: number,
      sinY: number,
      cosX: number,
      sinX: number
    ) => {
      const x1 = pt.x * cosY + pt.z * sinY;
      const z1 = -pt.x * sinY + pt.z * cosY;
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;
      const persp = FOCAL_LENGTH / (FOCAL_LENGTH + z2);
      return {
        sx: cx + x1 * persp,
        sy: cy + y2 * persp,
        z: z2,
      };
    };

    const drawLines = (particles: Particle[], isDark: boolean) => {
      const rgb = isDark ? "140, 185, 165" : "16, 110, 82";
      ctx.lineWidth = 0.6;
      const step = 4;
      for (let i = 0; i < particles.length; i += step) {
        const a = particles[i];
        for (let j = i + step; j < particles.length; j += step) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINE_DIST_SQ) {
            const dist = Math.sqrt(d2);
            const alpha = (1 - dist / LINE_DIST) * 0.08;
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    };

    const renderParticles = (particles: Particle[], isDark: boolean) => {
      const fillTable = isDark ? DARK_FILLS : LIGHT_FILLS;

      for (let k = 0; k < buckets.length; k += 1) {
        buckets[k].length = 0;
      }

      for (let i = 0; i < particles.length; i += 1) {
        const d = particles[i].depth;
        const b = Math.max(
          0,
          Math.min(DEPTH_BUCKETS - 1, Math.floor(d * DEPTH_BUCKETS))
        );
        buckets[b * 4 + particles[i].colorIndex].push(i);
      }

      for (let b = 0; b < DEPTH_BUCKETS; b += 1) {
        for (let c = 0; c < 4; c += 1) {
          const list = buckets[b * 4 + c];
          if (list.length === 0) continue;
          ctx.fillStyle = fillTable[c][b];
          ctx.beginPath();
          for (let j = 0; j < list.length; j += 1) {
            const p = particles[list[j]];
            // Depth-cued radius: 0.82x (back) -> 1.18x (front)
            const r = p.baseRadius * (0.82 + p.depth * 0.36);
            ctx.moveTo(p.x + r, p.y);
            ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          }
          ctx.fill();
        }
      }
    };

    const drawStatic = () => {
      const { w, h, shapeScale } = sizeRef.current;
      const particles = particlesRef.current;
      const targets = targetsRef.current;
      const mode = activeModeRef.current;
      const isDark = themeRef.current === "dark";
      const zRange = 55 * shapeScale;

      ctx.clearRect(0, 0, w, h);

      if (mode && targets) {
        const shape = targets[mode];
        const cosY = Math.cos(0.14);
        const sinY = Math.sin(0.14);
        const cosX = Math.cos(0.06);
        const sinX = Math.sin(0.06);
        const cx = w * 0.5;
        const cy = h * 0.5;

        for (let i = 0; i < particles.length; i += 1) {
          const proj = projectPoint(shape[i], cx, cy, cosY, sinY, cosX, sinX);
          particles[i].x = proj.sx;
          particles[i].y = proj.sy;
          particles[i].depth = Math.max(0, Math.min(1, 0.5 - proj.z / (zRange * 2)));
        }
      } else {
        for (let i = 0; i < particles.length; i += 1) {
          particles[i].depth = particles[i].idleDepth;
        }
        drawLines(particles, isDark);
      }

      renderParticles(particles, isDark);
    };

    drawStaticRef.current = drawStatic;

    const tick = (now: number) => {
      if (reducedMotionRef.current || !inViewRef.current || document.hidden) {
        rafId = null;
        return;
      }

      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0.008), 0.033);
      const stepScale = dt * 60;
      elapsed += dt;

      const { w, h, shapeScale } = sizeRef.current;
      const particles = particlesRef.current;
      const targets = targetsRef.current;
      const mode = activeModeRef.current;
      const pointer = pointerRef.current;
      const isDark = themeRef.current === "dark";
      const pad = 14;
      const zRange = 55 * shapeScale;

      // Subtle pointer-linked tilt (+-8 deg = +-0.14 rad)
      const targetTiltY = pointer.active ? pointer.nx * 0.14 : 0;
      const targetTiltX = pointer.active ? -pointer.ny * 0.14 : 0;
      smoothTiltY += (targetTiltY - smoothTiltY) * 0.08 * stepScale;
      smoothTiltX += (targetTiltX - smoothTiltX) * 0.08 * stepScale;

      ctx.clearRect(0, 0, w, h);

      if (mode && targets) {
        const shape = targets[mode];
        const damping = Math.pow(0.855, stepScale);
        // Restrained front-facing 2.5D harmonic sway (+-15 deg Y, +-7 deg X)
        const angleY = Math.sin(elapsed * 0.65) * 0.26 + smoothTiltY;
        const angleX = Math.cos(elapsed * 0.48) * 0.12 + smoothTiltX;
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        const cx = w * 0.5;
        const cy = h * 0.5;

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const proj = projectPoint(shape[i], cx, cy, cosY, sinY, cosX, sinX);

          const targetDepth = Math.max(0, Math.min(1, 0.5 - proj.z / (zRange * 2)));
          p.depth += (targetDepth - p.depth) * 0.1 * stepScale;

          const targetX =
            proj.sx + Math.cos(elapsed * p.oscFreqX + p.oscPhaseX) * p.oscAmp;
          const targetY =
            proj.sy + Math.sin(elapsed * p.oscFreqY + p.oscPhaseY) * p.oscAmp;

          p.vx += (targetX - p.x) * p.stiffness * stepScale;
          p.vy += (targetY - p.y) * p.stiffness * stepScale;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < REPULSE_RADIUS * REPULSE_RADIUS && d2 > 0.01) {
              const dist = Math.sqrt(d2);
              const force = ((REPULSE_RADIUS - dist) / REPULSE_RADIUS) * 2.2;
              p.vx += (dx / dist) * force * stepScale;
              p.vy += (dy / dist) * force * stepScale;
            }
          }

          p.vx *= damping;
          p.vy *= damping;
          p.x += p.vx * stepScale;
          p.y += p.vy * stepScale;
        }
      } else {
        const driftDamping = Math.pow(0.95, stepScale);

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];

          p.depth += (p.idleDepth - p.depth) * 0.06 * stepScale;
          p.vx += (p.baseDriftVx - p.vx) * 0.025 * stepScale;
          p.vy += (p.baseDriftVy - p.vy) * 0.025 * stepScale;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < REPULSE_RADIUS * REPULSE_RADIUS && d2 > 0.01) {
              const dist = Math.sqrt(d2);
              const force = ((REPULSE_RADIUS - dist) / REPULSE_RADIUS) * 1.4;
              p.vx += (dx / dist) * force * stepScale;
              p.vy += (dy / dist) * force * stepScale;
            }
          }

          p.vx *= driftDamping;
          p.vy *= driftDamping;
          p.x += p.vx * stepScale;
          p.y += p.vy * stepScale;

          if (p.x < pad) {
            p.x = pad;
            p.vx = Math.abs(p.vx);
            p.baseDriftVx = Math.abs(p.baseDriftVx);
          } else if (p.x > w - pad) {
            p.x = w - pad;
            p.vx = -Math.abs(p.vx);
            p.baseDriftVx = -Math.abs(p.baseDriftVx);
          }

          if (p.y < pad) {
            p.y = pad;
            p.vy = Math.abs(p.vy);
            p.baseDriftVy = Math.abs(p.baseDriftVy);
          } else if (p.y > h - pad) {
            p.y = h - pad;
            p.vy = -Math.abs(p.vy);
            p.baseDriftVy = -Math.abs(p.baseDriftVy);
          }
        }

        drawLines(particles, isDark);
      }

      renderParticles(particles, isDark);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotionRef.current) {
        drawStatic();
        return;
      }
      if (rafId === null && inViewRef.current && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    rebuildSize();
    if (reducedMotionRef.current) {
      drawStatic();
    } else {
      startLoop();
    }

    const resizeObserver = new ResizeObserver(() => {
      rebuildSize();
      if (reducedMotionRef.current) drawStatic();
    });
    resizeObserver.observe(box);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        inViewRef.current = visible;
        if (visible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(root);

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stopLoop();
      drawStaticRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [reducedMotion]);

  const clearReleaseTimer = () => {
    if (releaseTimerRef.current !== null) {
      window.clearTimeout(releaseTimerRef.current);
      releaseTimerRef.current = null;
    }
  };

  const handleModuleMouseEnter = () => {
    clearReleaseTimer();
  };

  const handleModuleMouseLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.nx = 0;
    pointerRef.current.ny = 0;
    if (pinnedMode === null && hoverMode !== null) {
      clearReleaseTimer();
      releaseTimerRef.current = window.setTimeout(() => {
        setHoverMode(null);
        releaseTimerRef.current = null;
      }, RELEASE_DELAY_MS);
    }
  };

  const handleTabMouseEnter = (mode: ModeId) => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }
    clearReleaseTimer();
    setHoverMode(mode);
  };

  const handleTabClick = (mode: ModeId) => {
    clearReleaseTimer();
    if (pinnedMode === mode) {
      setPinnedMode(null);
      setHoverMode(null);
    } else {
      setPinnedMode(mode);
      setHoverMode(null);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = canvasBoxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current.x = x;
    pointerRef.current.y = y;
    pointerRef.current.nx = (x / Math.max(1, rect.width)) * 2 - 1;
    pointerRef.current.ny = (y / Math.max(1, rect.height)) * 2 - 1;
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.nx = 0;
    pointerRef.current.ny = 0;
  };

  const activeCta = activeMode ? MODE_CTA[activeMode] : null;

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleModuleMouseEnter}
      onMouseLeave={handleModuleMouseLeave}
      className="relative border-0 bg-transparent shadow-none"
    >
      {/* Minimal Quiet Typography Tabs (no pill borders, no box, no dividers) */}
      <div
        role="tablist"
        aria-label="Particle field modes"
        className="flex flex-wrap items-center justify-center gap-5 pb-2 sm:gap-7 lg:justify-center"
      >
        {TABS.map((tab) => {
          const isActive = activeMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onMouseEnter={() => handleTabMouseEnter(tab.id)}
              onClick={() => handleTabClick(tab.id)}
              className={cn(
                "relative cursor-pointer pb-1.5 font-mono text-[11px] tracking-wide transition-colors duration-200 sm:text-xs",
                isActive
                  ? "font-semibold text-[#065F46] dark:text-[#34D399]"
                  : "text-[#4A5D54] hover:text-[#091510] dark:text-[#8CA398] dark:hover:text-[#ECF5F0]"
              )}
            >
              <span className="mr-1 opacity-60">{tab.index}</span>
              <span>{tab.label}</span>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#10B981] transition-transform duration-200 ease-out",
                  isActive ? "scale-x-100" : "scale-x-0"
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Seamless Floating 640-Dot High-DPI 2D Canvas Rendering Crisp 2.5D Sculptures */}
      <div
        ref={canvasBoxRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative h-[285px] w-full cursor-crosshair select-none overflow-hidden sm:h-[320px]"
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-label="Interactive 2.5D particle field morphing between curly brace code symbol, 3-layer neural network, and interlocking dual rings"
        />
      </div>

      {/* Fixed-Height Arrival Slot: Empty at rest, single subtle pill only when active */}
      <div className="flex h-11 items-center justify-center">
        <a
          href={activeCta?.href ?? "#contact"}
          tabIndex={activeCta ? 0 : -1}
          aria-hidden={!activeCta}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-[#C6D8D0] bg-white/70 px-4 py-2 text-[13px] font-medium text-[#0B3B2D] transition-all duration-250 ease-out hover:border-[#065F46] hover:bg-white dark:border-[#1E3A2F] dark:bg-[#0D1713]/70 dark:text-[#A7DFC8] dark:hover:border-[#34D399] dark:hover:bg-[#11201A]",
            activeCta
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-[6px] opacity-0"
          )}
        >
          <span>{activeCta?.label ?? ""}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
