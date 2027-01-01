"use client";
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

const Z = "M90 100 H400 L140 400 H430";
const LAYERS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
const GOLD = "#b9a38b";
const DARK = "#2c1f33";

// One pose per section, in page order. The Z blends between them as you scroll.
const POSES = [
  { id: "top", x: 24, y: 2, scale: 1, rotate: 0, spread: 1, color: GOLD, opacity: 0.55 },
  {
    id: "services",
    x: -22,
    y: 4,
    scale: 1.15,
    rotate: -14,
    spread: 2.2,
    color: DARK,
    opacity: 0.07,
  },
  {
    id: "approach",
    x: -18,
    y: 14,
    scale: 0.9,
    rotate: 10,
    spread: 1.4,
    color: GOLD,
    opacity: 0.07,
  },
  {
    id: "capabilities",
    x: 4,
    y: 0,
    scale: 1.05,
    rotate: 24,
    spread: 1.8,
    color: DARK,
    opacity: 0.07,
  },
  { id: "founder", x: 26, y: 0, scale: 1.1, rotate: 8, spread: 2.6, color: DARK, opacity: 0.07 },
  { id: "contact", x: 22, y: -4, scale: 1.2, rotate: 0, spread: 0.6, color: GOLD, opacity: 0.07 },
];

function Layer({
  depth,
  px,
  py,
  spread,
}: {
  depth: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
  spread: MotionValue<number>;
}) {
  const x = useTransform(() => depth * (5 * spread.get() + px.get() * 14));
  const y = useTransform(() => depth * (-5 * spread.get() + py.get() * 14));
  return (
    <motion.path
      d={Z}
      style={{ x, y }}
      stroke="currentColor"
      strokeWidth={depth === 0 ? 3 : 1.2}
      strokeOpacity={1 - Math.abs(depth) * 0.13}
    />
  );
}

export default function ZBackdrop() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const smooth = useSpring(scrollY, { stiffness: 120, damping: 30, restDelta: 0.5 });
  const [stops, setStops] = useState(() => POSES.map((_, i) => i * 800));
  const px = useSpring(useMotionValue(0), { stiffness: 70, damping: 20 });
  const py = useSpring(useMotionValue(0), { stiffness: 70, damping: 20 });

  // Measure where each section sits, and again whenever the page height changes.
  useEffect(() => {
    const measure = () => {
      let last = -1;
      setStops(
        POSES.map((p) => {
          const el = document.getElementById(p.id);
          const at = el
            ? el.getBoundingClientRect().top +
              window.scrollY +
              el.offsetHeight / 2 -
              window.innerHeight / 2
            : 0;
          const max = document.documentElement.scrollHeight - window.innerHeight;
          last = Math.max(last + 1, Math.min(at, max));
          return last;
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth - 0.5) * 2);
      py.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
    };
  }, [reduced, px, py]);

  const source = reduced ? scrollY : smooth;
  const x = useTransform(
    source,
    stops,
    POSES.map((p) => `${reduced ? 0 : p.x}vw`),
  );
  const y = useTransform(
    source,
    stops,
    POSES.map((p) => `${reduced ? 0 : p.y}vh`),
  );
  const scale = useTransform(
    source,
    stops,
    POSES.map((p) => (reduced ? 1 : p.scale)),
  );
  const rotate = useTransform(
    source,
    stops,
    POSES.map((p) => (reduced ? 0 : p.rotate)),
  );
  const spread = useTransform(
    source,
    stops,
    POSES.map((p) => (reduced ? 1 : p.spread)),
  );
  const opacity = useTransform(
    source,
    stops,
    POSES.map((p) => p.opacity),
  );
  const color = useTransform(
    source,
    stops,
    POSES.map((p) => p.color),
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center overflow-hidden"
    >
      <motion.svg
        viewBox="0 0 520 500"
        fill="none"
        className="size-[92vmin] shrink-0 overflow-visible"
        style={{ x, y, scale, rotate, opacity, color }}
      >
        {LAYERS.map((d) => (
          <Layer key={d} depth={d} px={px} py={py} spread={spread} />
        ))}
      </motion.svg>
    </div>
  );
}