"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { NAV, WHATSAPP_URL } from "@/lib/site";
import { DUR, EASE } from "@/lib/motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["top", "services", "approach", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/25 bg-aubergine">
      <nav aria-label="Main" className="flex h-16 items-center justify-between px-5 md:px-10">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-wider"
        >
          <Image src="/logo-mark.png" alt="" width={28} height={28} priority />
          ZENVORAX
        </a>
        <div className="hidden items-center gap-10 text-sm font-semibold md:flex">
          {NAV.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              className="relative py-2"
            >
              {l.label}
              {active === l.id && (
                <motion.span
                  layoutId="nav-line"
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-gold"
                  transition={{ duration: DUR.fast, ease: EASE }}
                />
              )}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gold px-4 py-2 transition-colors hover:bg-gold hover:text-aubergine"
          >
            Start a Project
          </a>
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative size-11 md:hidden"
        >
          <motion.span
            className="absolute left-2 top-[18px] h-0.5 w-7 bg-ivory"
            animate={open ? { y: 4, rotate: 45 } : { y: 0, rotate: 0 }}
          />
          <motion.span
            className="absolute left-2 top-[26px] h-0.5 w-7 bg-ivory"
            animate={open ? { y: -4, rotate: -45 } : { y: 0, rotate: 0 }}
          />
        </button>
      </nav>
      <motion.div
        aria-hidden
        className="h-px origin-left bg-gold"
        style={{ scaleX: scrollYProgress }}
      />
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0 }}
            animate={{ height: "calc(100dvh - 65px)" }}
            exit={{ height: 0 }}
            transition={{ duration: DUR.base, ease: EASE }}
            className="overflow-hidden bg-aubergine md:hidden"
          >
            <div className="flex flex-col px-5 pt-8">
              {[...NAV, { id: "wa", label: "Start a Project" }].map((l, i) => (
                <motion.a
                  key={l.id}
                  href={l.id === "wa" ? WHATSAPP_URL : `#${l.id}`}
                  {...(l.id === "wa" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08, duration: DUR.base, ease: EASE }}
                  className="border-b border-gold/25 py-5 font-display text-3xl font-bold"
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}