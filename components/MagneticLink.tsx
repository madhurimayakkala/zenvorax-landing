"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { SPRING } from "@/lib/motion";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  external?: boolean;
  arrow?: "down" | "out";
};

export default function MagneticLink({
  href,
  children,
  variant = "solid",
  external,
  arrow = "out",
}: Props) {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      style={{ x, y }}
      onPointerMove={move}
      onPointerLeave={reset}
      whileTap={{ scale: 0.96 }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-between gap-6 border px-6 py-4 text-sm font-bold transition-colors duration-300 ${
        variant === "solid"
          ? "border-gold bg-gold text-aubergine hover:bg-ivory hover:border-ivory"
          : "border-gold/60 text-ivory hover:bg-ivory/10"
      }`}
    >
      {children}
      <span aria-hidden className="relative block size-4 overflow-hidden">
        {[0, 1].map((i) => (
          <svg
            key={i}
            viewBox="0 0 16 16"
            className={`absolute inset-0 transition-transform duration-500 ${
              arrow === "out"
                ? i
                  ? "-translate-x-full translate-y-full group-hover:translate-x-0 group-hover:translate-y-0"
                  : "group-hover:translate-x-full group-hover:-translate-y-full"
                : i
                  ? "-translate-y-full group-hover:translate-y-0"
                  : "group-hover:translate-y-full"
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d={arrow === "out" ? "M3 13 13 3M5 3h8v8" : "M8 2v12M3 9l5 5 5-5"} />
          </svg>
        ))}
      </span>
    </motion.a>
  );
}