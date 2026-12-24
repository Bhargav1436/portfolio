import Image from "next/image";
import { about, profile, stats } from "@/lib/data";
import AnimatedCounter from "./AnimatedCounter";
import Reveal from "./Reveal";
import SectionShell from "./SectionShell";

export default function About() {
  return (
    <SectionShell id="about">
      <div className="px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            About
          </p>
          <h2 className="font-heading max-w-2xl text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            The developer behind the code
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal direction="left" delay={0.1}>
            <div className="relative mx-auto flex h-56 w-56 items-center justify-center sm:h-80 sm:w-80">
              <span className="absolute inset-0 rounded-full border border-border-strong" />
              <span className="absolute inset-4 rounded-full border border-dashed border-brand/35" />
              <div
                className="flex h-44 w-44 items-center justify-center rounded-full sm:h-64 sm:w-64"
                style={{
                  background:
                    "linear-gradient(140deg, var(--accent-teal-fill) 0%, var(--bg) 55%, var(--accent-gold-fill) 130%)",
                }}
              >
                <span className="font-heading text-4xl font-semibold text-white sm:text-6xl">
                  {profile.initials}
                </span>
              </div>

              <div className="absolute -bottom-2 -right-1 h-16 w-20 -rotate-6 overflow-hidden rounded-xl border-4 border-surface-alt shadow-lg sm:-bottom-4 sm:-right-4 sm:h-28 sm:w-32">
                <Image
                  src="/images/about-workspace.jpg"
                  alt="Laptop showing a code editor"
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {about.paragraph}
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-heading text-3xl font-semibold text-text-primary sm:text-4xl">
                    <AnimatedCounter value={stat.value} />
                  </dd>
                  <p className="mt-1 text-xs text-text-muted sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
