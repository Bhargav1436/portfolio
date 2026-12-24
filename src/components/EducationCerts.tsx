import { CheckCircle2, GraduationCap } from "lucide-react";
import { certifications, education } from "@/lib/data";
import Reveal from "./Reveal";
import SectionShell from "./SectionShell";

export default function EducationCerts() {
  return (
    <SectionShell id="education">
      <div className="px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Education &amp; Certifications
          </p>
          <h2 className="font-heading max-w-2xl text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            Academic foundation
          </h2>
        </Reveal>

        <div className="mt-14 flex snap-x gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
          {education.map((edu, idx) => (
            <Reveal
              key={edu.degree}
              delay={idx * 0.1}
              className="min-w-[280px] snap-start md:min-w-0"
            >
              <div className="h-full rounded-2xl border border-border bg-surface-alt p-6 transition-colors hover:border-brand/40">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-soft text-teal">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h3 className="font-heading mt-4 text-lg font-semibold text-text-primary">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-text-secondary">{edu.institute}</p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span className="text-text-muted">{edu.period}</span>
                  <span className="font-tabular font-semibold text-gold">
                    {edu.metric}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}

          {certifications.map((cert, idx) => (
            <Reveal
              key={cert.name}
              delay={(education.length + idx) * 0.1}
              className="min-w-[280px] snap-start md:min-w-0"
            >
              <div
                className="h-full rounded-2xl border border-gold/30 p-6"
                style={{
                  background:
                    "linear-gradient(155deg, var(--accent-gold-soft), var(--surface-alt) 55%)",
                }}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-soft text-gold">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <h3 className="font-heading mt-4 text-lg font-semibold text-text-primary">
                  {cert.name}
                </h3>
                <p className="mt-1 text-sm text-text-secondary">{cert.institute}</p>
                <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-text-secondary">
                  {cert.description}
                </p>
                <p className="mt-3 font-tabular text-sm font-semibold text-gold">
                  {cert.year}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
