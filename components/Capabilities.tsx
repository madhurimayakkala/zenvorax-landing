"use client";
import { useState } from "react";

// Drawn from Zenvorax's public internship roles, so it is not presented as a production stack.
const items = ["React", "Python", "Figma", "JavaScript", "APIs", "AI & Automation"];

export default function Capabilities() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="overflow-hidden bg-gold py-5 text-aubergine"
    >
      <div className="relative z-20 mb-3 flex items-center justify-between gap-4 px-5 md:px-10">
        <h2 id="capabilities-title" className="text-xs font-bold">
          Skills across our internship roles
        </h2>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-pressed={paused}
          className="min-h-11 text-xs font-bold underline underline-offset-4 motion-reduce:hidden"
        >
          {paused ? "Play" : "Pause"}
          <span className="sr-only"> scrolling skills</span>
        </button>
      </div>
      <div
        className="marquee flex w-max"
        style={paused ? { animationPlayState: "paused" } : undefined}
      >
        {[0, 1, 2, 3].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy > 0}
            className={`flex shrink-0 ${copy > 0 ? "motion-reduce:hidden" : "motion-reduce:w-screen motion-reduce:flex-wrap"}`}
          >
            {items.map((t) => (
              <li
                key={t}
                className="flex items-center gap-6 pr-6 font-display text-2xl font-bold whitespace-nowrap md:text-4xl"
              >
                <span aria-hidden className="size-2 rotate-45 bg-aubergine first:ml-5" />
                {t}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}