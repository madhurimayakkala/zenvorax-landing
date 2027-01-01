"use client";
import { motion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";

type P = { play: boolean; loop: boolean };
const S = "currentColor";
const build = (play: boolean, i: number, from: object) => ({
  initial: false as const,
  animate: play ? { opacity: 1, x: 0, y: 0, scale: 1 } : { opacity: 0, ...from },
  transition: { duration: DUR.base, delay: play ? i * 0.12 : 0, ease: EASE },
});

function Web({ play, loop }: P) {
  return (
    <>
      <motion.rect
        x="30"
        y="20"
        width="340"
        height="200"
        stroke={S}
        {...build(play, 0, { scale: 0.9 })}
      />
      <motion.g {...build(play, 1, { y: -30 })}>
        <path d="M30 48H370" stroke={S} />
        {[46, 60, 74].map((x) => (
          <circle key={x} cx={x} cy="34" r="4" stroke={S} />
        ))}
        <rect x="110" y="28" width="180" height="12" stroke={S} />
      </motion.g>
      <motion.rect
        x="48"
        y="66"
        width="80"
        height="136"
        fill="var(--color-sage)"
        {...build(play, 2, { x: -60 })}
      />
      <motion.rect
        x="142"
        y="66"
        width="210"
        height="64"
        fill="var(--color-gold)"
        {...build(play, 3, { x: 60 })}
      />
      {[142, 216, 290].map((x, i) => (
        <motion.rect
          key={x}
          x={x}
          y="144"
          width="62"
          height="58"
          stroke={S}
          {...build(play, 4 + i, { y: 40 })}
        />
      ))}
      {loop && (
        <motion.path
          d="M160 88h90M160 102h60"
          stroke={S}
          strokeWidth="4"
          animate={{ pathLength: [0, 1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}
    </>
  );
}

const WIRES = [
  "M60 60 C130 60 130 120 200 120",
  "M60 180 C130 180 130 120 200 120",
  "M200 120 C270 120 270 50 340 50",
  "M200 120 H340",
  "M200 120 C270 120 270 190 340 190",
];

function Ai({ play, loop }: P) {
  return (
    <>
      {WIRES.map((d, i) => (
        <g key={d}>
          <motion.path
            d={d}
            stroke={S}
            initial={false}
            animate={{ pathLength: play ? 1 : 0 }}
            transition={{ duration: DUR.slow, delay: i * 0.1, ease: EASE }}
          />
          {play && loop && (
            <motion.path
              d={d}
              stroke="var(--color-gold)"
              strokeWidth="5"
              pathLength="100"
              strokeDasharray="8 100"
              initial={{ strokeDashoffset: 8 }}
              animate={{ strokeDashoffset: -100 }}
              transition={{
                duration: 1.8,
                delay: i < 2 ? i * 0.3 : 0.9 + i * 0.15,
                repeat: Infinity,
                repeatDelay: 0.6,
                ease: "linear",
              }}
            />
          )}
        </g>
      ))}
      {[
        [60, 60],
        [60, 180],
        [340, 50],
        [340, 120],
        [340, 190],
      ].map(([x, y], i) => (
        <motion.rect
          key={i}
          x={x - 12}
          y={y - 12}
          width="24"
          height="24"
          fill="var(--color-ivory)"
          stroke={S}
          {...build(play, i, { scale: 0 })}
        />
      ))}
      <circle cx="200" cy="120" r="30" fill="var(--color-ivory)" stroke={S} />
      <motion.circle
        cx="200"
        cy="120"
        r="12"
        fill="var(--color-sage)"
        animate={play && loop ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={{ duration: 1.2, repeat: play && loop ? Infinity : 0 }}
      />
    </>
  );
}

function Design({ play, loop }: P) {
  const a = "M40 180 C100 20 180 20 200 120 S300 220 360 60";
  const b = "M40 180 C60 60 220 70 200 120 S340 180 360 60";
  const on = play && loop;
  const swing = { duration: 5, repeat: on ? Infinity : 0, ease: "easeInOut" as const };
  return (
    <>
      {[60, 120, 180].map((y) => (
        <path key={y} d={`M20 ${y}H380`} stroke={S} strokeOpacity=".15" />
      ))}
      <motion.path
        stroke={S}
        strokeWidth="2.5"
        initial={{ d: a }}
        animate={{ d: on ? [a, b, a] : a, pathLength: play ? 1 : 0 }}
        transition={{ d: swing, pathLength: { duration: DUR.slow, ease: EASE } }}
      />
      {[
        [40, 180, 100, 20],
        [360, 60, 300, 220],
      ].map(([x, y, hx, hy], i) => (
        <motion.g key={i} {...build(play, i + 2, { scale: 0.6 })}>
          <path d={`M${x} ${y}L${hx} ${hy}`} stroke="var(--color-gold)" />
          <circle cx={hx} cy={hy} r="6" fill="var(--color-gold)" />
          <rect x={x - 6} y={y - 6} width="12" height="12" fill="var(--color-ivory)" stroke={S} />
        </motion.g>
      ))}
      <motion.rect
        x="250"
        y="130"
        width="54"
        height="54"
        fill="var(--color-sage)"
        animate={on ? { rotate: [0, 90, 90, 0], x: [0, 40, 40, 0] } : { rotate: 0, x: 0 }}
        transition={swing}
      />
      <motion.circle
        cx="110"
        cy="130"
        r="20"
        stroke={S}
        animate={on ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={swing}
      />
    </>
  );
}

function Product({ play, loop }: P) {
  const plate = (y: number) => `M200 ${y - 38}L310 ${y}L200 ${y + 38}L90 ${y}Z`;
  return (
    <>
      <motion.path
        d="M90 70V170M310 70V170M200 108V208"
        stroke={S}
        strokeDasharray="3 5"
        initial={false}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ delay: 0.5 }}
      />
      {[170, 120, 70].map((y, i) => (
        <motion.g key={y} {...build(play, i, { y: -70 - i * 20 })}>
          <motion.g
            animate={play && loop ? { y: [0, (i - 1) * -8, 0] } : { y: 0 }}
            transition={{ duration: 4, repeat: play && loop ? Infinity : 0, ease: "easeInOut" }}
          >
            <path
              d={plate(y)}
              fill={["var(--color-sage)", "var(--color-gold)", "var(--color-ivory)"][i]}
              stroke={S}
            />
            <path d={`M90 ${y}v10l110 38 110-38v-10`} stroke={S} />
          </motion.g>
        </motion.g>
      ))}
    </>
  );
}

const ART = { web: Web, ai: Ai, design: Design, product: Product };
export type ArtKind = keyof typeof ART;

export default function ServiceArt({ kind, ...p }: P & { kind: ArtKind }) {
  const Art = ART[kind];
  return (
    <svg
      viewBox="16 8 368 224"
      fill="none"
      strokeWidth="1.5"
      aria-hidden
      className="w-full text-aubergine"
    >
      <Art {...p} />
    </svg>
  );
}