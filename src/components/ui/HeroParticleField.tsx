"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/providers/ThemeProvider";
import { siteConfig } from "@/config/site-data";
import { cn } from "@/lib/utils";

type ModeId = "engineering" | "research" | "collaborations";

/** Canonical 3D coordinate centered around (0, 0, 0); +z = forward toward viewer */
type Point3D = { x: number; y: number; z: number };

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseDriftVx: number;
  baseDriftVy: number;
  baseRadius: number;
  stiffness: number;
  shimmerPhase: number;
  shimmerFreq: number;
  intensity: number;
  visibility: number;
  depth: number; // normalized [0..1], 0 = back, 1 = front
  idleDepth: number;
  isIdleVisible: boolean;
};

const RELEASE_DELAY_MS = 1200;
const REPULSE_RADIUS = 78;
const REPULSE_RADIUS_SQ = REPULSE_RADIUS * REPULSE_RADIUS;
const PROXIMITY_RADIUS = REPULSE_RADIUS * 1.15;
const PROXIMITY_RADIUS_SQ = PROXIMITY_RADIUS * PROXIMITY_RADIUS;
const MAX_PUSH = 34;
const IDLE_VISIBLE_COUNT = 260;
const FOCAL_LENGTH = 520;
const DEPTH_BANDS = 4;
const COLOR_STEPS = 12;

type RGBA = [number, number, number, number];

function lerpRgbaTuple(a: RGBA, b: RGBA, t: number): RGBA {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
    a[3] + (b[3] - a[3]) * t,
  ];
}

/**
 * Precomputed [depthBand][colorStep] fill tables:
 * - Resting alpha modulates 0.62x (back) -> 1.0x (front)
 * - Displaced/hovered emerald dots blend cleanly up to 1.0x crisp brightness regardless of depth
 */
function buildDepthColorTable(rest: RGBA, mid: RGBA, peak: RGBA): string[][] {
  return Array.from({ length: DEPTH_BANDS }, (_, db) => {
    const depthFactor = 0.62 + (db / (DEPTH_BANDS - 1)) * 0.38;
    return Array.from({ length: COLOR_STEPS }, (_, cs) => {
      const t = cs / (COLOR_STEPS - 1);
      const [r, g, b, baseA] =
        t < 0.55
          ? lerpRgbaTuple(rest, mid, t / 0.55)
          : lerpRgbaTuple(mid, peak, (t - 0.55) / 0.45);
      // Smoothly lift alpha factor toward 1.0 as emerald hover intensity rises
      const effectiveDepth = depthFactor + (1 - depthFactor) * Math.min(1, t * 1.35);
      const a = +(baseA * effectiveDepth).toFixed(3);
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    });
  });
}

// Light Mode: Muted sage-pine -> Deep Forest -> Crisp Emerald
const LIGHT_FILLS = buildDepthColorTable(
  [105, 134, 121, 0.48],
  [5, 150, 105, 0.92],
  [16, 185, 129, 0.95]
);

// Dark Mode: Quiet muted pine-slate -> Luminous Emerald -> Bright Mint
const DARK_FILLS = buildDepthColorTable(
  [110, 145, 128, 0.42],
  [52, 211, 153, 0.96],
  [110, 231, 183, 0.92]
);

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

/** Draw razor-sharp symmetric `{ • • • }` onto the offscreen sampling canvas */
function drawEngineeringTemplate(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = "#000000";
  ctx.fillStyle = "#000000";
  ctx.lineWidth = 17 * s;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const drawLeftBrace = () => {
    ctx.beginPath();
    ctx.moveTo(-62 * s, -90 * s);
    ctx.bezierCurveTo(-80 * s, -90 * s, -86 * s, -72 * s, -86 * s, -48 * s);
    ctx.bezierCurveTo(-86 * s, -18 * s, -92 * s, -6 * s, -110 * s, 0);
    ctx.bezierCurveTo(-92 * s, 6 * s, -86 * s, 18 * s, -86 * s, 48 * s);
    ctx.bezierCurveTo(-86 * s, 72 * s, -80 * s, 90 * s, -62 * s, 90 * s);
    ctx.stroke();
  };

  drawLeftBrace();
  ctx.save();
  ctx.scale(-1, 1);
  drawLeftBrace();
  ctx.restore();

  const dotRadius = 13.5 * s;
  [-40 * s, 0, 40 * s].forEach((dx) => {
    ctx.beginPath();
    ctx.arc(dx, 0, dotRadius, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

/** Structured 2.5D Z-depth for `{ • • • }` */
function engineeringDepth(x: number, y: number, s: number): number {
  const dotRadius = 13.5 * s;
  const dotCenters = [-40 * s, 0, 40 * s];

  for (const dx of dotCenters) {
    const dist = Math.hypot(x - dx, y);
    if (dist <= dotRadius + 2.5 * s) {
      // Subtle 3D button/sphere dome: +16 at center tapering smoothly to +8 at rim
      const norm = Math.min(1, dist / dotRadius);
      return (16 - norm * norm * 8) * s;
    }
  }

  // Outer curly braces recessed at -10 with subtle horizontal contour bevel
  const absX = Math.abs(x);
  const bevel = Math.max(0, Math.min(1, (absX - 62 * s) / (48 * s)));
  return (-10 - bevel * 6) * s;
}

/** Draw crisp symmetric `3 -> 4 -> 2` Neural Network onto the offscreen sampling canvas */
function drawResearchTemplate(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = "#000000";

  const layers = [
    { x: -94 * s, ys: [-62 * s, 0, 62 * s] },
    { x: 0, ys: [-82 * s, -27 * s, 27 * s, 82 * s] },
    { x: 94 * s, ys: [-36 * s, 36 * s] },
  ];

  const nodeR = 15.5 * s;
  const ringWidth = 7.5 * s;
  const edgeWidth = 5 * s;
  const edgeClear = nodeR + ringWidth * 0.5 + 5.5 * s;

  ctx.lineWidth = edgeWidth;
  ctx.lineCap = "round";

  const drawEdgesBetween = (
    aLayer: { x: number; ys: number[] },
    bLayer: { x: number; ys: number[] }
  ) => {
    for (const ya of aLayer.ys) {
      for (const yb of bLayer.ys) {
        const dx = bLayer.x - aLayer.x;
        const dy = yb - ya;
        const len = Math.hypot(dx, dy) || 1;
        if (len <= edgeClear * 2) continue;
        const ux = dx / len;
        const uy = dy / len;
        ctx.beginPath();
        ctx.moveTo(aLayer.x + ux * edgeClear, ya + uy * edgeClear);
        ctx.lineTo(bLayer.x - ux * edgeClear, yb - uy * edgeClear);
        ctx.stroke();
      }
    }
  };

  drawEdgesBetween(layers[0], layers[1]);
  drawEdgesBetween(layers[1], layers[2]);

  ctx.lineWidth = ringWidth;
  layers.forEach((layer) => {
    layer.ys.forEach((ny) => {
      ctx.beginPath();
      ctx.arc(layer.x, ny, nodeR, 0, Math.PI * 2);
      ctx.stroke();
    });
  });

  ctx.restore();
}

/** Structured 2.5D Z-depth for `3 -> 4 -> 2` Neural Network */
function researchDepth(x: number, y: number, s: number): number {
  const colSpan = 94 * s;
  // Interpolate smoothly between column planes: Left (-14), Center (+14), Right (+4)
  let z: number;
  if (x <= 0) {
    const t = Math.max(0, Math.min(1, (x + colSpan) / colSpan));
    z = (-14 + t * 28) * s;
  } else {
    const t = Math.max(0, Math.min(1, x / colSpan));
    z = (14 - t * 10) * s;
  }

  // Push the 9 circular node rings +6 forward relative to connecting lines (+ subtle emboss)
  const layers = [
    { x: -94 * s, ys: [-62 * s, 0, 62 * s] },
    { x: 0, ys: [-82 * s, -27 * s, 27 * s, 82 * s] },
    { x: 94 * s, ys: [-36 * s, 36 * s] },
  ];
  const nodeR = 15.5 * s;
  const ringOuter = nodeR + 4.8 * s;

  for (const layer of layers) {
    if (Math.abs(x - layer.x) > ringOuter) continue;
    for (const ny of layer.ys) {
      const dist = Math.hypot(x - layer.x, y - ny);
      if (dist <= ringOuter) {
        const edgeDist = Math.abs(dist - nodeR);
        const emboss = Math.max(0, 1 - edgeDist / (4.5 * s)) * 2 * s;
        return z + 6 * s + emboss;
      }
    }
  }

  return z;
}

/** Draw crisp symmetric interlocking dual rings with clean weave gaps */
function drawCollaborationsTemplate(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number
) {
  ctx.save();
  ctx.translate(cx, cy);

  const offsetX = 42 * s;
  const r = 74 * s;
  const ringWidth = 17.5 * s;
  const gapWidth = ringWidth + 13 * s;
  const crossY = Math.sqrt(Math.max(0, r * r - offsetX * offsetX));

  ctx.strokeStyle = "#000000";
  ctx.lineWidth = ringWidth;

  // Left ring
  ctx.beginPath();
  ctx.arc(-offsetX, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  // Clear symmetric weave gap at bottom intersection (right ring passes over at bottom)
  const bottomRightAngle = Math.atan2(crossY, -offsetX);
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = gapWidth;
  ctx.beginPath();
  ctx.arc(offsetX, 0, r, bottomRightAngle - 0.34, bottomRightAngle + 0.34);
  ctx.stroke();
  ctx.restore();

  // Right ring
  ctx.beginPath();
  ctx.arc(offsetX, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  // Clear weave gap at top intersection and redraw left ring arc over top
  const topLeftAngle = Math.atan2(-crossY, offsetX);
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = gapWidth;
  ctx.beginPath();
  ctx.arc(-offsetX, 0, r, topLeftAngle - 0.34, topLeftAngle + 0.34);
  ctx.stroke();
  ctx.restore();

  ctx.lineWidth = ringWidth;
  ctx.beginPath();
  ctx.arc(-offsetX, 0, r, topLeftAngle - 0.42, topLeftAngle + 0.42);
  ctx.stroke();

  ctx.restore();
}

/** Structured 2.5D opposite-tilted depth for Interlocking Dual Rings */
function collaborationsDepth(x: number, y: number, s: number): number {
  const offsetX = 42 * s;
  const r = 74 * s;
  const dLeft = Math.abs(Math.hypot(x + offsetX, y) - r);
  const dRight = Math.abs(Math.hypot(x - offsetX, y) - r);
  const isLeft = dLeft <= dRight;

  const ringDist = isLeft ? dLeft : dRight;
  const emboss = Math.max(0, 1 - ringDist / (9 * s)) * 2 * s;

  // Opposite horizontal depth tilts + slight vertical weave slope so top/bottom visibly interlock
  if (isLeft) {
    return (x + offsetX) * 0.28 - y * 0.12 + emboss;
  }
  return -(x - offsetX) * 0.28 + y * 0.12 + emboss;
}

/**
 * Scan offscreen canvas on a strict uniform Cartesian grid `(gx, gy)`
 * returning centered 3D coordinates `(tx, ty, tz)` for every cell with alpha > 128.
 */
function sampleCartesianGrid3D(
  offCtx: CanvasRenderingContext2D,
  w: number,
  h: number,
  spacing: number,
  zFn?: (rx: number, ry: number) => number
): Point3D[] {
  const img = offCtx.getImageData(0, 0, w, h).data;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const points: Point3D[] = [];

  const cols = Math.floor((w - spacing) / spacing);
  const rows = Math.floor((h - spacing) / spacing);
  const startX = (w - cols * spacing) * 0.5;
  const startY = (h - rows * spacing) * 0.5;

  for (let row = 0; row <= rows; row += 1) {
    const gy = startY + row * spacing;
    const py = Math.min(h - 1, Math.max(0, Math.round(gy)));
    for (let col = 0; col <= cols; col += 1) {
      const gx = startX + col * spacing;
      const px = Math.min(w - 1, Math.max(0, Math.round(gx)));
      if (img[(py * w + px) * 4 + 3] > 128) {
        const rx = gx - cx;
        const ry = gy - cy;
        points.push({ x: rx, y: ry, z: zFn ? zFn(rx, ry) : 0 });
      }
    }
  }

  return points;
}

/**
 * Sample all 3 silhouettes with shared uniform Cartesian grid spacing (~1,300–1,600 dots)
 * and structured 2.5D Z-depth.
 */
function buildMatrixTargets3D(
  w: number,
  h: number
): Record<ModeId, Point3D[]> {
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const offCtx = off.getContext("2d", { willReadFrequently: true });
  if (!offCtx) {
    return { engineering: [], research: [], collaborations: [] };
  }

  const cx = w * 0.5;
  const cy = h * 0.5;
  const s = Math.min((h * 0.76) / 196, (w * 0.84) / 248, 1.24);

  const renderAndSample = (
    draw: (ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number) => void,
    spacing: number,
    zFn?: (rx: number, ry: number) => number
  ) => {
    offCtx.clearRect(0, 0, w, h);
    draw(offCtx, cx, cy, s);
    return sampleCartesianGrid3D(offCtx, w, h, spacing, zFn);
  };

  let spacing = 4.6;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const sampleCount = renderAndSample(drawEngineeringTemplate, spacing).length;
    if (sampleCount >= 1280 && sampleCount <= 1620) break;
    const ratio = Math.sqrt(sampleCount / 1450);
    spacing = Math.max(3.6, Math.min(5.6, spacing * ratio));
  }

  const engineering = renderAndSample(
    drawEngineeringTemplate,
    spacing,
    (rx, ry) => engineeringDepth(rx, ry, s)
  );
  const research = renderAndSample(
    drawResearchTemplate,
    spacing,
    (rx, ry) => researchDepth(rx, ry, s)
  );
  const collaborations = renderAndSample(
    drawCollaborationsTemplate,
    spacing,
    (rx, ry) => collaborationsDepth(rx, ry, s)
  );

  // Coprime shuffle for graceful full-field morphing between shapes
  const shuffle = (pts: Point3D[]) => {
    const n = pts.length;
    if (n < 5) return pts;
    let stride = Math.max(3, Math.floor(n * 0.37));
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    while (gcd(stride, n) !== 1) stride += 1;
    const out = new Array<Point3D>(n);
    for (let i = 0; i < n; i += 1) {
      out[i] = pts[(i * stride) % n];
    }
    return out;
  };

  return {
    engineering: shuffle(engineering),
    research: shuffle(research),
    collaborations: shuffle(collaborations),
  };
}

function createParticle(w: number, h: number, idx: number): Particle {
  const pad = 14;
  const angle = Math.random() * Math.PI * 2;
  const speed = 0.16 + Math.random() * 0.28;
  const idleDepth = 0.25 + Math.random() * 0.65;
  return {
    x: pad + Math.random() * Math.max(10, w - pad * 2),
    y: pad + Math.random() * Math.max(10, h - pad * 2),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    baseDriftVx: Math.cos(angle) * speed,
    baseDriftVy: Math.sin(angle) * speed,
    baseRadius: 1.35 + (idx % 3) * 0.1,
    stiffness: 0.035 + Math.random() * 0.023,
    shimmerPhase: Math.random() * Math.PI * 2,
    shimmerFreq: 1.6 + Math.random() * 1.4,
    intensity: 0,
    visibility: idx < IDLE_VISIBLE_COUNT ? 1 : 0,
    depth: idleDepth,
    idleDepth,
    isIdleVisible: idx < IDLE_VISIBLE_COUNT,
  };
}

function syncParticlePool(
  pool: Particle[],
  neededCount: number,
  w: number,
  h: number
): Particle[] {
  const targetCount = Math.max(IDLE_VISIBLE_COUNT, neededCount);
  if (pool.length < targetCount) {
    for (let i = pool.length; i < targetCount; i += 1) {
      pool.push(createParticle(w, h, i));
    }
  } else if (pool.length > targetCount) {
    pool.length = targetCount;
  }
  return pool;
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
  const sizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });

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
    let smoothTiltYaw = 0;
    let smoothTiltPitch = 0;

    // Preallocated buckets: [depthBand * COLOR_STEPS + colorStep]
    const buckets: number[][] = Array.from(
      { length: DEPTH_BANDS * COLOR_STEPS },
      () => []
    );

    const rebuildSize = () => {
      const rect = box.getBoundingClientRect();
      const w = Math.max(200, Math.round(rect.width));
      const h = Math.max(220, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      sizeRef.current = { w, h };

      const targets = buildMatrixTargets3D(w, h);
      targetsRef.current = targets;

      const maxCount = Math.max(
        targets.engineering.length,
        targets.research.length,
        targets.collaborations.length
      );

      particlesRef.current = syncParticlePool(
        particlesRef.current,
        maxCount,
        w,
        h
      );

      particlesRef.current.forEach((p) => {
        p.x = Math.min(Math.max(p.x, 12), w - 12);
        p.y = Math.min(Math.max(p.y, 12), h - 12);
      });
    };

    const project3D = (
      pt: Point3D,
      cx: number,
      cy: number,
      cosY: number,
      sinY: number,
      cosX: number,
      sinX: number
    ) => {
      // Yaw around Y-axis
      const x1 = pt.x * cosY + pt.z * sinY;
      const z1 = -pt.x * sinY + pt.z * cosY;
      // Pitch around X-axis
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;
      // Soft perspective (+z = forward toward viewer)
      const persp = FOCAL_LENGTH / Math.max(120, FOCAL_LENGTH - z2);
      return {
        sx: cx + x1 * persp,
        sy: cy + y2 * persp,
        zRot: z2,
      };
    };

    const renderFrame = (
      particles: Particle[],
      isDark: boolean,
      pointer: { x: number; y: number; active: boolean }
    ) => {
      const fillTable = isDark ? DARK_FILLS : LIGHT_FILLS;

      for (let k = 0; k < buckets.length; k += 1) {
        buckets[k].length = 0;
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (p.visibility <= 0.03) continue;
        const db = Math.min(
          DEPTH_BANDS - 1,
          Math.max(0, Math.floor(p.depth * DEPTH_BANDS))
        );
        const cs = Math.min(
          COLOR_STEPS - 1,
          Math.max(0, Math.round(p.intensity * (COLOR_STEPS - 1)))
        );
        buckets[db * COLOR_STEPS + cs].push(i);
      }

      // Draw back-to-front across 4 depth bands x 12 ignition steps (zero ctx.shadowBlur)
      for (let db = 0; db < DEPTH_BANDS; db += 1) {
        for (let cs = 0; cs < COLOR_STEPS; cs += 1) {
          const list = buckets[db * COLOR_STEPS + cs];
          if (list.length === 0) continue;
          ctx.fillStyle = fillTable[db][cs];
          ctx.beginPath();
          for (let j = 0; j < list.length; j += 1) {
            const p = particles[list[j]];
            // Depth-cued radius: 0.84x (back) -> 1.16x (front), times hover scale 1.0x -> 1.32x
            const depthScale = 0.84 + p.depth * 0.32;
            const hoverScale = 1 + p.intensity * 0.32;
            const r = p.baseRadius * depthScale * hoverScale * p.visibility;
            ctx.moveTo(p.x + r, p.y);
            ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          }
          ctx.fill();
        }
      }

      // Minimal circular magnetic lens indicator right at cursor while hovering inside canvas
      if (pointer.active) {
        ctx.save();
        ctx.strokeStyle = isDark
          ? "rgba(52, 211, 153, 0.40)"
          : "rgba(16, 185, 129, 0.35)";
        ctx.lineWidth = 1;
        ctx.setLineDash([2.5, 2.5]);
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 9, 0, Math.PI * 2);
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.fillStyle = isDark
          ? "rgba(52, 211, 153, 0.72)"
          : "rgba(5, 150, 105, 0.65)";
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const drawStatic = () => {
      const { w, h } = sizeRef.current;
      const particles = particlesRef.current;
      const targets = targetsRef.current;
      const mode = activeModeRef.current;
      const isDark = themeRef.current === "dark";
      const cx = w * 0.5;
      const cy = h * 0.5;

      ctx.clearRect(0, 0, w, h);

      if (mode && targets) {
        const shape = targets[mode];
        const cosY = Math.cos(0.16);
        const sinY = Math.sin(0.16);
        const cosX = Math.cos(0.08);
        const sinX = Math.sin(0.08);
        const zRange = 46;

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          if (i < shape.length) {
            const proj = project3D(shape[i], cx, cy, cosY, sinY, cosX, sinX);
            p.x = proj.sx;
            p.y = proj.sy;
            p.depth = Math.max(0, Math.min(1, 0.5 + proj.zRot / (zRange * 2)));
            p.visibility = 1;
            p.intensity = 0;
          } else {
            p.visibility = 0;
          }
        }
      } else {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.visibility = p.isIdleVisible ? 1 : 0;
          p.depth = p.idleDepth;
          p.intensity = 0;
        }
      }

      renderFrame(particles, isDark, { x: -9999, y: -9999, active: false });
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

      const { w, h } = sizeRef.current;
      const particles = particlesRef.current;
      const targets = targetsRef.current;
      const mode = activeModeRef.current;
      const pointer = pointerRef.current;
      const isDark = themeRef.current === "dark";
      const pad = 12;
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Smooth pointer-linked extra tilt (+-0.12 rad ~= +-7 deg)
      const desiredTiltYaw = pointer.active ? pointer.nx * 0.12 : 0;
      const desiredTiltPitch = pointer.active ? -pointer.ny * 0.12 : 0;
      smoothTiltYaw += (desiredTiltYaw - smoothTiltYaw) * 0.07 * stepScale;
      smoothTiltPitch += (desiredTiltPitch - smoothTiltPitch) * 0.07 * stepScale;

      ctx.clearRect(0, 0, w, h);

      if (mode && targets) {
        const shape = targets[mode];
        const shapeLen = shape.length;
        const damping = Math.pow(0.82, stepScale);

        // Restrained front-facing 2.5D sway (+-12 deg Y, +-6 deg X) + pointer tilt
        const yaw = Math.sin(elapsed * 0.55) * 0.21 + smoothTiltYaw;
        const pitch = Math.cos(elapsed * 0.42) * 0.10 + smoothTiltPitch;
        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const cosX = Math.cos(pitch);
        const sinX = Math.sin(pitch);
        const zRange = 46;

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];

          if (i >= shapeLen) {
            p.visibility += (0 - p.visibility) * 0.14 * stepScale;
            p.intensity *= 0.88;
            continue;
          }

          p.visibility += (1 - p.visibility) * 0.14 * stepScale;

          // Project canonical 3D point through gentle 2.5D perspective
          const proj = project3D(shape[i], cx, cy, cosY, sinY, cosX, sinX);
          const targetDepth = Math.max(
            0,
            Math.min(1, 0.5 + proj.zRot / (zRange * 2))
          );
          p.depth += (targetDepth - p.depth) * 0.14 * stepScale;

          // Ultra-subtle 0.25px breathing shimmer preserves razor-sharp grid alignment
          const baseX = proj.sx;
          const baseY = proj.sy;
          let tx = baseX + Math.cos(elapsed * p.shimmerFreq + p.shimmerPhase) * 0.25;
          let ty = baseY + Math.sin(elapsed * p.shimmerFreq + p.shimmerPhase) * 0.25;
          let targetIntensity = 0;

          // Pointfex-style magnetic lens repulsion directly over the projected 2.5D coordinates
          if (pointer.active) {
            const dx = baseX - pointer.x;
            const dy = baseY - pointer.y;
            const d2 = dx * dx + dy * dy;

            if (d2 < PROXIMITY_RADIUS_SQ) {
              const dist = Math.sqrt(d2);
              if (d2 < REPULSE_RADIUS_SQ && dist > 0.01) {
                const norm = 1 - dist / REPULSE_RADIUS;
                const push = norm * norm * MAX_PUSH;
                tx += (dx / dist) * push;
                ty += (dy / dist) * push;
                targetIntensity = Math.min(1, norm * 1.15);
              } else {
                const prox = 1 - dist / PROXIMITY_RADIUS;
                targetIntensity = prox * 0.45;
              }
            }
          }

          p.vx += (tx - p.x) * p.stiffness * 2.4 * stepScale;
          p.vy += (ty - p.y) * p.stiffness * 2.4 * stepScale;
          p.vx *= damping;
          p.vy *= damping;
          p.x += p.vx * stepScale;
          p.y += p.vy * stepScale;

          const liveDisp = Math.hypot(p.x - baseX, p.y - baseY);
          const dispIntensity = Math.min(1, liveDisp / 22);
          const desired = Math.max(targetIntensity, dispIntensity * 0.9);
          p.intensity += (desired - p.intensity) * 0.18 * stepScale;
        }
      } else {
        const driftDamping = Math.pow(0.94, stepScale);

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const targetVis = p.isIdleVisible ? 1 : 0;
          p.visibility += (targetVis - p.visibility) * 0.1 * stepScale;
          p.depth += (p.idleDepth - p.depth) * 0.06 * stepScale;

          if (p.visibility <= 0.02 && !p.isIdleVisible) {
            p.intensity *= 0.9;
            continue;
          }

          p.vx += (p.baseDriftVx - p.vx) * 0.025 * stepScale;
          p.vy += (p.baseDriftVy - p.vy) * 0.025 * stepScale;

          let targetIntensity = 0;
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < PROXIMITY_RADIUS_SQ) {
              const dist = Math.sqrt(d2);
              if (d2 < REPULSE_RADIUS_SQ && dist > 0.01) {
                const norm = 1 - dist / REPULSE_RADIUS;
                const force = norm * norm * 1.8;
                p.vx += (dx / dist) * force * stepScale;
                p.vy += (dy / dist) * force * stepScale;
                targetIntensity = Math.min(1, norm * 1.1);
              } else {
                targetIntensity = (1 - dist / PROXIMITY_RADIUS) * 0.4;
              }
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

          p.intensity += (targetIntensity - p.intensity) * 0.14 * stepScale;
        }
      }

      renderFrame(particles, isDark, pointer);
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

      {/* High-Density 2.5D Uniform Dot-Matrix Canvas with Magnetic Emerald Lens */}
      <div
        ref={canvasBoxRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn(
          "relative h-[285px] w-full select-none overflow-hidden sm:h-[320px]",
          reducedMotion ? "cursor-default" : "cursor-none"
        )}
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-label="Interactive 2.5D dot-matrix particle field morphing between curly braces code symbol, 3-layer neural network, and interlocking dual rings with gentle perspective tilt and magnetic cursor wave"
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
