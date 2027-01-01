"use client";
import { motion } from "framer-motion";
import MagneticLink from "./MagneticLink";
import { WHATSAPP_URL } from "@/lib/site";
import { DUR, EASE } from "@/lib/motion";

const lines = [
  { text: "Bold ideas.", cls: "text-ivory" },
  { text: "Built to scale.", cls: "text-gold" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-end px-5 pb-10 pt-24 md:px-10"
    >
      <div className="relative z-20">
        <h1 className="font-display text-[clamp(2.25rem,11.5vw,6rem)] font-extrabold leading-none tracking-[-0.045em] lg:text-[clamp(4rem,min(10vw,17vh),9.5rem)]">
          {lines.map((l, i) => (
            <span key={l.text} className={`block overflow-hidden pb-[0.12em] ${l.cls}`}>
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: DUR.slow, delay: 0.1 + i * 0.08, ease: EASE }}
              >
                {l.text}{" "}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: DUR.base, ease: EASE }}
          className="mt-8 grid gap-6 border-t border-gold/40 pt-6 lg:grid-cols-12 lg:items-center"
        >
          <p className="max-w-md text-ivory/80 lg:col-span-6">
            Web applications, AI automation and UI/UX design for businesses and product teams.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <MagneticLink href={WHATSAPP_URL} external>
              Start a Project
            </MagneticLink>
            <MagneticLink href="#services" variant="outline" arrow="down">
              Explore Services
            </MagneticLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}