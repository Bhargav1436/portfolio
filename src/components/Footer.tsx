import { Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import Reveal from "./Reveal";
import SectionShell from "./SectionShell";

export default function Footer() {
  return (
    <SectionShell id="contact" as="footer" cardClassName="mb-2.5 sm:mb-3.5">
      <div className="px-6 py-16 text-center sm:px-10 sm:py-20 lg:px-14">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Get In Touch
          </p>
          <h2 className="font-heading mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-text-primary sm:text-5xl">
            Let&rsquo;s Build Something Remarkable
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-text-secondary">
            Open to full-stack opportunities and collaborations. Reach out and
            let&rsquo;s talk about what you&rsquo;re building.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}?subject=Let's Build Something Together`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Let&apos;s Build
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: "rotate(45deg)" }}>
                <path d="M3 13L13 3M13 3H6M13 3V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 text-sm font-semibold text-text-primary transition-colors hover:border-brand hover:text-brand"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-center gap-6 border-t border-border pt-8 sm:flex-row sm:justify-between">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} {profile.name}. Kolar, Karnataka.
          </p>

          <div className="flex items-center gap-5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-text-muted transition-colors hover:text-brand"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            {profile.github ? (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-text-muted transition-colors hover:text-brand"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
            ) : (
              <span
                aria-hidden="true"
                className="text-text-muted opacity-50"
                title="GitHub profile coming soon"
              >
                <GithubIcon className="h-5 w-5" />
              </span>
            )}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-text-muted transition-colors hover:text-brand"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
