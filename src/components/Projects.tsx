import { ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import { projects } from "@/lib/data";
import Reveal from "./Reveal";
import SectionShell from "./SectionShell";
import TiltCard from "./TiltCard";

export default function Projects() {
  return (
    <SectionShell id="projects">
      <div className="px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Projects
          </p>
          <h2 className="font-heading max-w-2xl text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            Selected work
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <Reveal key={project.name} delay={idx * 0.12} direction="scale">
              <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface-alt shadow-[0_20px_45px_-30px_hsl(var(--shadow-color))] transition-colors duration-300 hover:border-brand/40">
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 1024px) min(33vw, 424px), (min-width: 768px) 50vw, 100vw"
                    priority={idx === 0}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        idx % 2 === 0
                          ? "linear-gradient(180deg, rgba(8,20,32,0.05) 0%, rgba(8,20,32,0.65) 100%)"
                          : "linear-gradient(180deg, rgba(232,72,29,0.05) 0%, rgba(30,17,10,0.65) 100%)",
                    }}
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                    {project.type}
                  </p>
                  <h3 className="font-heading mt-1.5 text-xl font-semibold text-text-primary">
                    {project.name}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border-strong px-2.5 py-1 text-xs text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>

                  <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-text-secondary">
                    <span className="font-semibold text-brand">Outcome — </span>
                    {project.outcome}
                  </p>

                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
                    >
                      View Project
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  ) : (
                    <span
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-text-muted"
                      title="Private / not publicly deployed"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      Private deployment
                    </span>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
