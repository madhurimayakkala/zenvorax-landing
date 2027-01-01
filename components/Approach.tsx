"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { DUR, EASE } from "@/lib/motion";

const principles = [
  {
    title: "Clean engineering.",
    text: "Maintainable code. Scalable architecture. Reliable digital experiences.",
  },
  { title: "Intuitive design.", text: "Modern interfaces built around the people who use them." },
  { title: "Practical AI.", text: "Intelligent automation that solves real business problems." },
];

export default function Approach() {
  return (
    <section id="approach" className="scroll-mt-16 bg-aubergine">
      <svg
        aria-hidden
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="block h-12 w-full md:h-24"
      >
        <path d="M0 0H100V0L62 0 38 10H0Z" fill="var(--color-ivory)" />
      </svg>
      <div className="relative z-20 grid gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-sage">The Zenvorax approach</p>
          <h2 className="mt-6 font-display text-4xl font-extrabold leading-none tracking-[-0.045em] md:text-7xl">
            <Reveal>Built with </Reveal>
            <span className="block text-gold">
              <Reveal delay={0.1}>intention.</Reveal>
            </span>
          </h2>
        </div>
        <ol className="lg:col-span-7">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="relative grid grid-cols-[3rem_1fr] gap-4 py-8 md:grid-cols-[6rem_1fr]"
            >
              <motion.span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left bg-gold/50"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: DUR.slow, ease: EASE }}
              />
              <span aria-hidden className="font-display text-xl font-bold text-gold">
                0{i + 1}
              </span>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: DUR.base, ease: EASE }}
              >
                <h3 className="font-display text-2xl font-bold md:text-3xl">{p.title}</h3>
                <p className="mt-2 max-w-md text-ivory/75">{p.text}</p>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}