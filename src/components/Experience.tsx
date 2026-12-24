"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { experience } from "@/lib/data";
import Reveal from "./Reveal";
import SectionShell from "./SectionShell";

function ExperienceCard({
  item,
  align,
}: {
  item: (typeof experience)[number];
  align: "left" | "right";
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`group relative rounded-2xl border border-border bg-surface-alt p-6 shadow-[0_16px_36px_-28px_hsl(var(--shadow-color))] transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 sm:p-7 ${
        align === "left" ? "sm:mr-auto sm:text-right" : "sm:ml-auto"
      } sm:w-[calc(50%-2.5rem)] sm:max-w-lg`}
    >
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.15em] text-brand">
        {item.period}
      </p>
      <h3 className="font-heading text-xl font-semibold text-text-primary">
        {item.role}
      </h3>
      <p className="mt-0.5 text-sm text-text-secondary">
        {item.org} &middot; {item.location}
      </p>

      <div
        className={`mt-4 flex flex-wrap gap-2 ${
          align === "left" ? "sm:justify-end" : ""
        }`}
      >
        {item.badges.map((badge) => (
          <span
            key={badge}
            className="rounded-full border border-gold/30 bg-gold-soft px-3 py-1 text-xs font-medium text-gold"
          >
            {badge}
          </span>
        ))}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-text-secondary">
        {item.summary}
      </p>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand cursor-pointer ${
          align === "left" ? "sm:flex-row-reverse" : ""
        }`}
        aria-expanded={open}
      >
        {open ? "Hide details" : "View responsibilities"}
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <ul
              className={`mt-4 space-y-2.5 border-t border-border pt-4 text-sm text-text-secondary ${
                align === "left" ? "sm:text-right" : ""
              }`}
            >
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Experience() {
  return (
    <SectionShell id="experience">
      <div className="px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Experience
          </p>
          <h2 className="font-heading max-w-2xl text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            Where I&rsquo;ve put these skills to work
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-border sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-14">
            {experience.map((item, idx) => (
              <Reveal
                key={item.role}
                direction={idx % 2 === 0 ? "left" : "right"}
                className="relative pl-12 sm:pl-0"
              >
                <span className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-brand bg-surface sm:left-1/2" />
                <ExperienceCard
                  item={item}
                  align={idx % 2 === 0 ? "left" : "right"}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
