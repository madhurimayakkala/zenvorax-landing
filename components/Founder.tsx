"use client";
import { motion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";
import { LINKEDIN_URL } from "@/lib/site";

export default function Founder() {
  return (
    <section
      id="founder"
      aria-label="Founder's statement"
      className="on-light bg-ivory px-5 py-20 text-aubergine md:px-10 md:py-28"
    >
      <motion.figure
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: DUR.slow, ease: EASE }}
        className="relative z-20 grid gap-8 lg:grid-cols-12"
      >
        <figcaption className="border-t-4 border-aubergine pt-4 lg:col-span-3">
          <span className="block font-display text-lg font-bold">Karan Yadav</span>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm underline-offset-4 hover:underline"
          >
            Founder, Zenvorax Technologies
          </a>
        </figcaption>
        <blockquote className="font-display text-2xl font-semibold leading-snug md:text-4xl lg:col-span-9 lg:text-5xl lg:leading-tight">
          “We focus on clean engineering, modern design, and practical AI to build fast, scalable
          digital products for growing businesses.”
        </blockquote>
      </motion.figure>
    </section>
  );
}