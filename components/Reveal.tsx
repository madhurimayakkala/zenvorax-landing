"use client";
import { motion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";

// The hero's line rise, played when a heading scrolls into view.
export default function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.span
      className="block overflow-hidden pb-[0.14em]"
      initial="down"
      whileInView="up"
      viewport={{ once: true }}
    >
      <motion.span
        className="block"
        variants={{ down: { y: "110%" }, up: { y: 0 } }}
        transition={{ duration: DUR.slow, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}