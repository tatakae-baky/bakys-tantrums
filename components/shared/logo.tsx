import type { SVGProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./logo.module.css";

export interface LogoProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

// The same ordered 4 by 4 Bayer pattern and blue palette as the footer Earth.
const DITHER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const PALETTE = ["deep", "ocean", "light", "cloud"] as const;

type Point = readonly [number, number];
type Curve = readonly [Point, Point, Point, Point];

const STEPS = 28;

// The mark is a copperplate B drawn as five pen strokes: the thin upper loop,
// the heavy diagonal stem, the right shoulder, the lower bowl, and the swash
// that closes on the left. Each stroke is a cubic spine with a radius that
// eases along it, so the weight thickens and thins the way a nib would.
const STROKES: readonly { curves: readonly Curve[]; from: number; to: number }[] = [
  {
    // upper loop, apex around the left to the waist
    curves: [
      [
        [27, 3],
        [20, 2],
        [14, 4],
        [11, 8],
      ],
      [
        [11, 8],
        [8.4, 11],
        [8.2, 15],
        [9.6, 18],
      ],
      [
        [9.6, 18],
        [10.8, 19.6],
        [13.4, 20.4],
        [16.4, 20.6],
      ],
    ],
    from: 1.7,
    to: 2,
  },
  {
    // stem, apex down to the tail
    curves: [
      [
        [27, 3],
        [24, 9],
        [21, 15],
        [19, 21],
      ],
      [
        [19, 21],
        [17, 26],
        [15.2, 30],
        [13.6, 33.5],
      ],
    ],
    from: 2.4,
    to: 2.3,
  },
  {
    // shoulder, apex down to the waist
    curves: [
      [
        [27, 3],
        [30.4, 5.4],
        [32.2, 9.2],
        [32.2, 13],
      ],
      [
        [32.2, 13],
        [32.2, 16.4],
        [29.4, 19.2],
        [23, 20.6],
      ],
    ],
    from: 1.7,
    to: 2,
  },
  {
    // lower bowl
    curves: [
      [
        [23, 20.6],
        [30.6, 20.8],
        [33.4, 24.2],
        [33.4, 27.6],
      ],
      [
        [33.4, 27.6],
        [33.4, 31.6],
        [28.8, 34.8],
        [21.6, 35.2],
      ],
    ],
    from: 2.2,
    to: 2,
  },
  {
    // swash, tapering out to a point
    curves: [
      [
        [21.6, 35.2],
        [15.4, 35.6],
        [9.4, 34.6],
        [5.8, 32.2],
      ],
      [
        [5.8, 32.2],
        [3.8, 30.6],
        [2.6, 28.6],
        [3.4, 26.8],
      ],
    ],
    from: 2,
    to: 0.55,
  },
];

function sampleCurve([p0, p1, p2, p3]: Curve) {
  const points: Point[] = [];
  for (let step = 0; step <= STEPS; step++) {
    const t = step / STEPS;
    const u = 1 - t;
    points.push([
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ]);
  }
  return points;
}

function ribbon({ curves, from, to }: (typeof STROKES)[number]) {
  const spine: Point[] = [];
  curves.forEach((curve, index) => {
    const points = sampleCurve(curve);
    spine.push(...(index === 0 ? points : points.slice(1)));
  });
  return spine.map(([x, y], index) => ({
    x,
    y,
    radius: from + (to - from) * (index / (spine.length - 1)),
  }));
}

const MARK = STROKES.map(ribbon);

function distanceBetween(x: number, y: number, a: (typeof MARK)[number][number], b: (typeof MARK)[number][number]) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lengthSquared = dx * dx + dy * dy;
  let t = 0;
  if (lengthSquared > 0) {
    t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / lengthSquared));
  }
  return Math.hypot(x - (a.x + dx * t), y - (a.y + dy * t));
}

function insideMark(x: number, y: number) {
  return MARK.some((stroke) => {
    for (let index = 0; index < stroke.length - 1; index++) {
      const a = stroke[index];
      const b = stroke[index + 1];
      if (distanceBetween(x, y, a, b) <= (a.radius + b.radius) / 2) return true;
    }
    return false;
  });
}

const pixelPaths = PALETTE.map(() => "");

for (let y = 0; y < 40; y++) {
  for (let x = 0; x < 40; x++) {
    const front = insideMark(x + 0.5, y + 0.5);
    const side = insideMark(x - 1, y - 1);
    if (!front && !side) continue;

    const threshold = (DITHER[(y % 4) * 4 + x % 4] + 0.5) / 16;
    const light = 1 - (x / 40 * 0.65 + y / 40 * 0.35);
    if (front && threshold > 0.92 + light * 0.07) continue;

    const shade = front
      ? Math.min(3, Math.floor(0.45 + light * 2.5 + threshold))
      : threshold > 0.8 ? 1 : 0;
    pixelPaths[shade] += `M${x} ${y}h1v1h-1z`;
  }
}

export function Logo({ size = 20, className, ...props }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", styles.logo, className)}
      {...props}
    >
      {PALETTE.map((shade, index) => (
        <path key={shade} d={pixelPaths[index]} fill={`rgb(var(--footer-earth-${shade}))`} />
      ))}
    </svg>
  );
}

export default Logo;
