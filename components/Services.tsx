"use client";
import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import SeamHeading from "./SeamHeading";
import ServiceArt, { type ArtKind } from "./art/ServiceArt";
import { DUR, EASE } from "@/lib/motion";

const services: { kind: ArtKind; title: string; text: string; tags: string; span: string }[] = [
  {
    kind: "web",
    title: "Web Development",
    text: "Fast, responsive web applications with clean, maintainable code.",
    tags: "Next.js / TypeScript / APIs",
    span: "lg:col-span-7",
  },
  {
    kind: "ai",
    title: "AI & Python Automation",
    text: "Repetitive workflows handled by software, so your team can focus on decisions.",
    tags: "Python / LLMs / Integrations",
    span: "lg:col-span-5",
  },
  {
    kind: "design",
    title: "UI/UX Design",
    text: "Clear interfaces shaped around how your users actually work.",
    tags: "Research / Wireframes / Prototypes",
    span: "lg:col-span-5",
  },
  {
    kind: "product",
    title: "Product Engineering",
    text: "From first idea to launch and iteration, built as one product.",
    tags: "MVPs / Architecture / Delivery",
    span: "lg:col-span-7",
  },
];

function Service({ s }: { s: (typeof services)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.5, once: true });
  const visible = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [replaying, setReplaying] = useState(false);

  // Take the pieces apart, then let them assemble again.
  const replay = () => {
    if (reduced || replaying) return;
    setReplaying(true);
    setTimeout(() => setReplaying(false), 450);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: DUR.base, ease: EASE }}
      className={`group relative z-20 flex h-full flex-col border-t border-aubergine pt-4 ${s.span}`}
    >
      <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">{s.title}</h3>
      <p className="mt-2 max-w-lg text-sm text-aubergine/80 md:text-base">{s.text}</p>
      <p className="mt-2 text-xs font-semibold text-aubergine/70">{s.tags}</p>
      <div ref={ref} className="mt-auto pt-4">
        <button
          type="button"
          onClick={replay}
          onPointerEnter={(e) => e.pointerType === "mouse" && replay()}
          disabled={!!reduced}
          aria-label={`Replay animation: ${s.title}`}
          className="block w-full border border-aubergine/20 px-3 pt-3 transition-colors duration-500 enabled:cursor-pointer group-hover:border-aubergine group-hover:bg-gold/15"
        >
          <span className="block h-44 sm:h-52 [&>svg]:h-full">
            <ServiceArt kind={s.kind} play={seen && !replaying} loop={visible && !reduced} />
          </span>
          <span
            aria-hidden
            className="flex h-9 items-center justify-end gap-2 text-xs font-bold motion-reduce:invisible"
          >
            <motion.span
              className="size-2 bg-aubergine"
              animate={
                visible && !reduced ? { rotate: [0, 90, 90], scale: [1, 1.35, 1] } : undefined
              }
              transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1 }}
            />
            <span className="[@media(hover:hover)]:hidden">Tap to replay</span>
            <span className="hidden [@media(hover:hover)]:inline">Hover to replay</span>
          </span>
        </button>
      </div>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section id="services" className="on-light relative scroll-mt-16 bg-ivory text-aubergine">
      <SeamHeading from="dark" lines={["What we", "build."]} />
      <div className="px-5 pb-14 pt-6 md:px-10">
        <p className="relative z-20 mb-10 max-w-xs text-aubergine/80 lg:ml-auto">
          Four services that work on their own or together.
        </p>
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
          {services.map((s) => (
            <Service key={s.kind} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}