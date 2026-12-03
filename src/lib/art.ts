/* eslint-disable no-bitwise, unicorn/numeric-separators-style -- the PRNG and hash are 32-bit integer maths */
/** Generated wall art: a curve from the project id, sampled at equal spacing for stamps. */

export const STYLES = [
  "spiral",
  "wave",
  "rose",
  "lissajous",
  "radial",
  "noise",
] as const;
export type Style = (typeof STYLES)[number];

export interface Point {
  x: number;
  y: number;
}

export const WIDTH = 720;
export const HEIGHT = 450;

// Canonical LCG from the artwork brief, kept for parity with its samples.
const createRandom = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
};

/** FNV-1a: a stable seed from a slug, so art follows the project, not its position. */
const seedFrom = (text: string): number => {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    hash = Math.imul(hash ^ (text.codePointAt(i) ?? 0), 0x01000193);
  }
  return hash >>> 0;
};

/** The brief's reference geometry; `variation` is 0–1. */
const curve = (seed: number, style: Style, variation: number) => {
  const random = createRandom(seed);
  const v = variation;
  const phase = random() * Math.PI * 2;
  const phase2 = random() * Math.PI * 2;
  const turns = 1.1 + random() * 2.8;
  const petals = 2 + Math.floor(random() * 5);
  const freq = 1 + Math.floor(random() * 4);
  const freq2 = 2 + Math.floor(random() * 5);
  const stretch = 0.65 + random() * 0.5;
  return (t: number): Point => {
    const a = t * Math.PI * 2;
    let x = 0;
    let y = 0;
    if (style === "spiral") {
      const r = (1 - t) * (175 + 25 * v * Math.sin(a * freq + phase2));
      x = r * Math.cos(a * turns + phase) * 1.65;
      y = r * Math.sin(a * turns + phase);
    } else if (style === "wave") {
      x = -305 + 610 * t;
      y =
        100 * Math.sin(a * freq + phase) +
        40 * v * Math.cos(a * freq2 + phase2);
    } else if (style === "rose") {
      const r =
        170 *
        Math.cos(petals * a + phase) *
        (1 - v * 0.2 + v * 0.2 * Math.sin(a * 3));
      x = r * Math.cos(a) * 1.65;
      y = r * Math.sin(a);
    } else if (style === "lissajous") {
      x = 265 * Math.sin(a * freq + phase);
      y = 165 * Math.sin(a * freq2 + phase2 * v);
    } else if (style === "radial") {
      const r =
        170 * (0.18 + 0.82 * Math.abs(Math.sin((a * petals) / 2)) ** (0.6 + v));
      x = r * Math.cos(a + phase) * 1.65;
      y = r * Math.sin(a + phase);
    } else {
      x = -285 + 570 * t;
      y =
        70 * Math.sin(a + phase) +
        v *
          (72 * Math.sin(a * 3 + phase2) +
            24 * Math.sin(a * 7 + phase) +
            12 * Math.cos(a * 13 + phase2));
    }
    x += v * 12 * Math.sin(a * 7 + phase);
    y += v * 10 * Math.cos(a * 5 + phase2);
    return { x: WIDTH / 2 + x, y: HEIGHT / 2 + y * stretch };
  };
};

/** `count` points spaced equally along the curve's length, so stamps don't bunch where it slows. */
export const samplePath = (
  seed: number,
  style: Style,
  variation: number,
  count: number
): Point[] => {
  const at = curve(seed, style, variation);
  const steps = 2500;
  const dense = Array.from({ length: steps + 1 }, (_, i) => at(i / steps));
  const lengths = [0];
  for (let i = 1; i <= steps; i += 1) {
    const a = dense[i - 1] as Point;
    const b = dense[i] as Point;
    lengths.push((lengths[i - 1] as number) + Math.hypot(b.x - a.x, b.y - a.y));
  }
  const total = lengths[steps] as number;
  const out: Point[] = [];
  let j = 1;
  for (let k = 0; k < count; k += 1) {
    const target = (total * k) / Math.max(1, count - 1);
    while (j < steps && (lengths[j] as number) < target) {
      j += 1;
    }
    const a = dense[j - 1] as Point;
    const b = dense[j] as Point;
    const span = (lengths[j] as number) - (lengths[j - 1] as number);
    const f = span > 0 ? (target - (lengths[j - 1] as number)) / span : 0;
    out.push({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f });
  }
  return out;
};

/** One piece of a stamp in unit space (±.5): filled, or stroked when `line` is set. */
interface Part {
  d: string;
  tone: "ink" | "ground";
  line?: number;
  /** Drawn smaller around the stamp's centre, for inner contours. */
  scale?: number;
  /** Dash length for a stitched stroke. */
  dash?: number;
}

export const FAMILIES = [
  "collage",
  "stripes",
  "disc",
  "hatch",
  "leaf",
  "glyph",
  "checker",
  "rings",
  "crescent",
  "flower",
  "triangle",
  "parallelogram",
  "polygon",
  "chevron",
  "dots",
  "arch",
  "star",
] as const;
type Family = (typeof FAMILIES)[number];

const n = (v: number) => Number(v.toFixed(3));
const circle = (cx: number, cy: number, r: number) =>
  `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
const square = (cx: number, cy: number, s: number) =>
  `M${n(cx - s / 2)} ${n(cy - s / 2)}h${n(s)}v${n(s)}h${n(-s)}Z`;
const triangle = (cx: number, cy: number, s: number) =>
  `M${n(cx)} ${n(cy - s / 2)}L${n(cx + s / 2)} ${n(cy + s / 2)}H${n(cx - s / 2)}Z`;
const UNIT = square(0, 0, 1);

/**
 * A solid shape with a texture inside and a ground-coloured edge. Each repeat's edge cuts into the
 * one beneath, so overdraw reads as stacked edges instead of one ink band.
 */
const solid = (d: string, r: () => number): Part[] => {
  const kind = Math.floor(r() * 4);
  // Stroke widths are divided by `scale` so lines keep one weight after shrinking.
  const texture: Part[][] = [
    // Engraved contours.
    [
      { d, tone: "ground", line: 0.025 / 0.7, scale: 0.7 },
      { d, tone: "ground", line: 0.025 / 0.4, scale: 0.4 },
    ],
    // Stitching just inside the edge.
    [{ d, tone: "ground", line: 0.025 / 0.78, scale: 0.78, dash: 0.07 }],
    // Bullseye.
    [
      { d, tone: "ground", scale: 0.55 },
      { d, tone: "ink", scale: 0.3 },
    ],
    // Grain: a few seeded specks near the centre.
    [
      {
        d: Array.from({ length: 5 }, () =>
          circle((r() - 0.5) * 0.36, (r() - 0.5) * 0.36, 0.025 + r() * 0.03)
        ).join(""),
        tone: "ground",
      },
    ],
  ];
  return [
    { d, tone: "ink" },
    ...(texture[kind] as Part[]),
    { d, tone: "ground", line: 0.015 + r() * 0.02 },
  ];
};

// Each family builds one asymmetric stamp; unrotated repeats then show different edges as the path turns.
const BUILD: Record<Family, (r: () => number) => Part[]> = {
  collage: (r) => {
    const shapes = [circle, square, triangle];
    const shape = shapes[Math.floor(r() * 3)] as typeof circle;
    return [
      { d: UNIT, tone: "ink" },
      { d: "M-.5 -.5H.5L-.5 .5Z", tone: "ground" },
      {
        d: shape((r() - 0.5) * 0.3, (r() - 0.5) * 0.3, 0.45 + r() * 0.2),
        tone: "ground",
      },
      { d: `M-.5 ${n(r() * 0.4)}Q${n(r() - 0.5)} -.1 .5 .5H-.5Z`, tone: "ink" },
      { d: UNIT, tone: "ground", line: 0.04 },
    ];
  },
  stripes: (r) => {
    const across = r() < 0.5;
    const parts: Part[] = [];
    let at = -0.5;
    let ink = true;
    while (at < 0.5) {
      const w = Math.min(0.5 - at, 0.06 + r() * 0.22);
      parts.push({
        d: across
          ? `M-.5 ${n(at)}h1v${n(w)}h-1Z`
          : `M${n(at)} -.5h${n(w)}v1h${n(-w)}Z`,
        tone: ink ? "ink" : "ground",
      });
      at += w;
      ink = !ink;
    }
    parts.push({ d: circle(0.18, -0.15, 0.12 + r() * 0.1), tone: "ground" });
    return parts;
  },
  disc: (r) => {
    const k = 3 + Math.floor(r() * 6);
    const turn = r() * Math.PI * 2;
    const parts: Part[] = [];
    for (let i = 0; i < k; i += 1) {
      const a = turn + (i / k) * Math.PI * 2;
      const b = turn + ((i + 1) / k) * Math.PI * 2;
      parts.push({
        d: `M0 0L${n(0.5 * Math.cos(a))} ${n(0.5 * Math.sin(a))}A.5 .5 0 0 1 ${n(0.5 * Math.cos(b))} ${n(0.5 * Math.sin(b))}Z`,
        tone: i % 2 === 0 ? "ink" : "ground",
      });
    }
    parts.push(
      {
        d: circle(0.08, 0.06, 0.1 + r() * 0.12),
        tone: r() < 0.5 ? "ink" : "ground",
      },
      { d: circle(0, 0, 0.5), tone: "ground", line: 0.04 }
    );
    return parts;
  },
  hatch: (r) => {
    const gap = 0.07 + r() * 0.07;
    const lines: string[] = [];
    // Lines x - y = c, clipped to the unit square: an engraved diagonal.
    for (let c = -1 + gap / 2; c < 1; c += gap) {
      const x0 = Math.max(-0.5, c - 0.5);
      const x1 = Math.min(0.5, c + 0.5);
      lines.push(`M${n(x0)} ${n(x0 - c)}L${n(x1)} ${n(x1 - c)}`);
    }
    return [
      { d: UNIT, tone: "ground" },
      { d: lines.join(""), tone: "ink", line: 0.025 + r() * 0.025 },
      { d: UNIT, tone: "ink", line: 0.06 },
      { d: triangle(-0.15, 0.12, 0.35 + r() * 0.2), tone: "ink" },
    ];
  },
  leaf: (r) => {
    const w = 0.22 + r() * 0.2;
    return [
      { d: `M0 -.5Q${n(w * 2)} 0 0 .5Q${n(-w * 2)} 0 0 -.5Z`, tone: "ink" },
      {
        d: "M0 -.42V.42M0 -.1L.15 -.26M0 .1L-.15 -.06M0 .25L.13 .12",
        tone: "ground",
        line: 0.035,
      },
      {
        d: `M0 -.5Q${n(w * 2)} 0 0 .5Q${n(-w * 2)} 0 0 -.5Z`,
        tone: "ground",
        line: 0.04,
      },
    ];
  },
  glyph: (r) => {
    // The mark's circle, square and triangle on its line, in a seeded order.
    const order = [circle, square, triangle];
    // Seeded swap, not sort(): sort with a random comparator differs between engines and breaks hydration.
    const j = Math.floor(r() * 3);
    [order[0], order[j]] = [
      order[j] as typeof circle,
      order[0] as typeof circle,
    ];
    return [
      { d: "M-.36 0H.36", tone: "ink", line: 0.05 },
      ...order.map((shape, i) => ({
        d: shape(-0.33 + i * 0.33, 0, 0.26),
        tone: (i === 1 && r() < 0.5 ? "ground" : "ink") as Part["tone"],
      })),
      { d: square(0.33, 0, 0.1), tone: "ground" },
    ];
  },
  triangle: (r) => {
    const s = 0.55 + r() * 0.4;
    // A ground triangle cut off-centre leaves a thick edge on one side.
    return solid(triangle(0, 0.02, s), r);
  },
  parallelogram: (r) => {
    const lean = 0.15 + r() * 0.25;
    const h = 0.3 + r() * 0.3;
    const top = -h / 2;
    const shape = (dy: number) =>
      `M${n(-0.5 + lean)} ${n(top + dy)}H.5L${n(0.5 - lean)} ${n(-top + dy)}H-.5Z`;
    return [
      ...solid(shape(-0.1), r),
      { d: shape(0.25), tone: "ink", line: 0.05 },
    ];
  },
  polygon: (r) => {
    const k = 5 + Math.floor(r() * 4);
    const turn = r() * Math.PI;
    const ring = (rad: number, dx: number) =>
      `M${Array.from({ length: k }, (_, i) => {
        const a = turn + (i / k) * Math.PI * 2;
        return `${n(dx + rad * Math.cos(a))} ${n(rad * Math.sin(a))}`;
      }).join("L")}Z`;
    return [
      ...solid(ring(0.5, 0), r),
      { d: ring(0.1, 0.12 + r() * 0.08), tone: "ink" },
    ];
  },
  checker: (r) => {
    const k = 2 + Math.floor(r() * 3);
    const s = 1 / k;
    const cells: string[] = [];
    for (let i = 0; i < k; i += 1) {
      for (let j = 0; j < k; j += 1) {
        if ((i + j) % 2 === 0) {
          cells.push(square(-0.5 + s * (i + 0.5), -0.5 + s * (j + 0.5), s));
        }
      }
    }
    return [
      { d: cells.join(""), tone: "ink" },
      { d: circle(0.5 - s / 2, 0.5 - s / 2, s * 0.35), tone: "ink" },
      // Ground seams between cells and round the tile.
      { d: cells.join(""), tone: "ground", line: 0.03 },
      { d: UNIT, tone: "ground", line: 0.04 },
    ];
  },
  rings: (r) => {
    const k = 3 + Math.floor(r() * 3);
    const cx = (r() - 0.5) * 0.12;
    const cy = (r() - 0.5) * 0.12;
    // Largest first, alternating tones, drifting off centre so each repeat shows a lopsided edge.
    return Array.from({ length: k }, (_, i) => ({
      d: circle(cx * i, cy * i, 0.5 * (1 - i / k)),
      tone: (i % 2 === 0 ? "ink" : "ground") as Part["tone"],
    }));
  },
  crescent: (r) => {
    const a = r() * Math.PI * 2;
    const shift = 0.12 + r() * 0.15;
    return [
      { d: circle(0, 0, 0.5), tone: "ink" },
      {
        d: circle(shift * Math.cos(a), shift * Math.sin(a), 0.4),
        tone: "ground",
      },
      { d: circle(0, 0, 0.5), tone: "ground", line: 0.04 },
    ];
  },
  flower: (r) => {
    const k = 3 + Math.floor(r() * 5);
    const w = 0.25 + r() * 0.35;
    const turn = r() * Math.PI * 2;
    const d = Array.from({ length: k }, (_, i) => {
      const a = turn + (i / k) * Math.PI * 2;
      const tip = `${n(0.5 * Math.cos(a))} ${n(0.5 * Math.sin(a))}`;
      const c1 = `${n(0.35 * Math.cos(a - w))} ${n(0.35 * Math.sin(a - w))}`;
      const c2 = `${n(0.35 * Math.cos(a + w))} ${n(0.35 * Math.sin(a + w))}`;
      return `M0 0Q${c1} ${tip}Q${c2} 0 0Z`;
    }).join("");
    return [
      ...solid(d, r),
      { d: circle(0, 0, 0.07 + r() * 0.06), tone: "ground" },
    ];
  },
  chevron: (r) => {
    const k = 2 + Math.floor(r() * 3);
    const depth = 0.2 + r() * 0.3;
    const d = Array.from({ length: k }, (_, i) => {
      const y = -0.35 + (i * 0.7) / Math.max(1, k - 1);
      return `M-.45 ${n(y)}L0 ${n(y + depth)}L.45 ${n(y)}`;
    }).join("");
    const w = 0.1 + r() * 0.06;
    // A ground core inside each ink line: a hollow tube with two edges.
    return [
      { d, tone: "ink", line: w },
      { d, tone: "ground", line: w * 0.35 },
    ];
  },
  dots: (r) => {
    const k = 3 + Math.floor(r() * 3);
    const s = 1 / k;
    const d: string[] = [];
    for (let i = 0; i < k; i += 1) {
      for (let j = 0; j < k; j += 1) {
        // Dots swell towards one corner.
        const grow = 0.2 + (0.25 * (i + j)) / (2 * k);
        d.push(
          circle(
            -0.5 + s * (i + 0.5),
            -0.5 + s * (j + 0.5),
            s * grow + r() * s * 0.05
          )
        );
      }
    }
    return [
      { d: d.join(""), tone: "ink" },
      // Edge scaled to the grid, so it never hollows out the smallest dots.
      { d: d.join(""), tone: "ground", line: s * 0.08 },
    ];
  },
  arch: (r) => {
    const k = 2 + Math.floor(r() * 3);
    const d = Array.from({ length: k }, (_, i) => {
      const rad = 0.45 * (1 - i / (k + 0.5));
      return `M${n(-rad)} .5V${n(0.5 - rad * 0.6)}A${n(rad)} ${n(rad)} 0 0 1 ${n(rad)} ${n(0.5 - rad * 0.6)}V.5`;
    }).join("");
    return [
      { d, tone: "ink", line: 0.08 + r() * 0.04 },
      { d, tone: "ground", line: 0.025 },
      { d: "M-.5 .47H.5", tone: "ink", line: 0.06 },
    ];
  },
  star: (r) => {
    const k = 4 + Math.floor(r() * 5);
    const inner = 0.12 + r() * 0.2;
    const turn = r() * Math.PI;
    const pts = Array.from({ length: k * 2 }, (_, i) => {
      const a = turn + (i / (k * 2)) * Math.PI * 2;
      const rad = i % 2 === 0 ? 0.5 : inner;
      return `${n(rad * Math.cos(a))} ${n(rad * Math.sin(a))}`;
    });
    return [
      ...solid(`M${pts.join("L")}Z`, r),
      { d: circle(inner * 0.3, -inner * 0.2, inner * 0.45), tone: "ground" },
    ];
  },
};

export interface Artwork {
  style: Style;
  family: Family;
  stamp: Part[];
  /** One fixed rotation for every repeat of the stamp, in degrees. */
  rotate: number;
  /** Stamps in drawing order: centre and side length in viewBox units. */
  stamps: { x: number; y: number; size: number }[];
}

/** Everything a pin's picture needs, from a seed: the project id, or the id plus a per-visit salt. */
export const artworkFor = (seed: string): Artwork => {
  // Separate streams so changing one choice never reshuffles the others.
  const pick = createRandom(seedFrom(`${seed}:pick`));
  const style = STYLES[Math.floor(pick() * STYLES.length)] as Style;
  const size = 34 + pick() * 26;
  const variation = 0.3 + pick() * 0.4;
  const phase = pick() * Math.PI * 2;
  const stampRandom = createRandom(seedFrom(`${seed}:stamp`));
  const family = FAMILIES[
    Math.floor(stampRandom() * FAMILIES.length)
  ] as Family;
  const rotate = [0, 0, 15, 45, 90][Math.floor(stampRandom() * 5)] as number;
  const stamp = BUILD[family](stampRandom);
  const count = 220;
  const points = samplePath(
    seedFrom(`${seed}:geometry`),
    style,
    variation,
    count
  );
  const stamps = points.map((p, i) => ({
    ...p,
    size:
      size *
      (1 + variation * 0.4 * Math.sin((i / count) * Math.PI * 2 + phase)),
  }));
  return { style, family, stamp, rotate, stamps };
};
