import React from "react";
import { ArrowUpRight } from "lucide-react";
import { RESUME_DATA, type ExperienceItem } from "@/data/resume-data";
import { PrintButton } from "@/components/print-button";
import { GoogleLogo, MetaLogo } from "@/components/company-logos";

function CompanyMark({ logo }: { logo?: ExperienceItem["logo"] }) {
  if (logo === "google") {
    return (
      <GoogleLogo className="h-[14px] w-[14px] shrink-0 text-zinc-950 print:h-[9.5pt] print:w-[9.5pt]" />
    );
  }
  if (logo === "meta") {
    return (
      <MetaLogo className="h-[18px] w-[18px] shrink-0 text-zinc-950 print:h-[11.5pt] print:w-[11.5pt]" />
    );
  }
  return null;
}

function ResumeSection({
  id,
  title,
  anchor = false,
  children,
}: {
  id: string;
  title: string;
  anchor?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={
        anchor
          ? "mt-9 grid grid-cols-1 gap-y-5 border-t-2 border-zinc-950 pt-9 sm:mt-11 sm:pt-11 md:grid-cols-[172px_1fr] md:gap-x-10 print:mt-5 print:grid-cols-[124px_1fr] print:gap-x-8 print:pt-5"
          : "mt-10 grid grid-cols-1 gap-y-5 border-t border-zinc-200 pt-9 sm:mt-12 sm:pt-10 md:grid-cols-[172px_1fr] md:gap-x-10 print:mt-5 print:grid-cols-[124px_1fr] print:gap-x-8 print:pt-4"
      }
    >
      <h2
        id={`${id}-heading`}
        className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 md:pt-[5px] print:pt-[2px] print:text-[8pt] print:text-zinc-500"
      >
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-zinc-950 print:h-[2px]"
      />

      <main className="mx-auto max-w-[820px] px-6 py-12 sm:px-10 sm:py-20 print:max-w-none print:px-0 print:py-0">
        {/* Masthead */}
        <header className="print:pt-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-[2.25rem] font-bold leading-[1.03] tracking-[-0.04em] text-zinc-950 sm:text-[3.25rem] print:text-[24pt]">
                {RESUME_DATA.name}
              </h1>
              <p className="mt-2.5 text-[15px] font-medium tracking-[-0.01em] text-zinc-600 sm:text-[17px] print:mt-1 print:text-[10.5pt]">
                <span>{RESUME_DATA.role}</span>
                <span aria-hidden="true" className="mx-2 text-zinc-300">
                  /
                </span>
                <span className="text-zinc-500">{RESUME_DATA.location}</span>
              </p>
            </div>

            <div className="shrink-0 pt-1.5">
              <PrintButton />
            </div>
          </div>

          <nav
            aria-label="Contact and links"
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] text-zinc-600 print:mt-3 print:gap-x-4 print:text-[8.5pt]"
          >
            <a
              href={`mailto:${RESUME_DATA.email}`}
              className="transition-colors hover:text-zinc-950 hover:underline hover:decoration-zinc-950 hover:underline-offset-4"
            >
              {RESUME_DATA.email}
            </a>

            <a
              href={RESUME_DATA.website.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-0.5 transition-colors hover:text-zinc-950"
            >
              <span className="group-hover:underline group-hover:decoration-zinc-950 group-hover:underline-offset-4">
                {RESUME_DATA.website.label}
              </span>
              <ArrowUpRight className="h-3 w-3 text-zinc-400 transition-transform group-hover:translate-x-[1px] group-hover:-translate-y-[1px] group-hover:text-zinc-950 print:hidden" />
            </a>

            {RESUME_DATA.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-0.5 transition-colors hover:text-zinc-950"
              >
                <span className="group-hover:underline group-hover:decoration-zinc-950 group-hover:underline-offset-4">
                  <span className="print:hidden">{social.name}</span>
                  <span className="hidden print:inline">{social.label}</span>
                </span>
                <ArrowUpRight className="h-3 w-3 text-zinc-400 transition-transform group-hover:translate-x-[1px] group-hover:-translate-y-[1px] group-hover:text-zinc-950 print:hidden" />
              </a>
            ))}
          </nav>
        </header>

        {/* Experience */}
        <ResumeSection id="experience" title="Experience" anchor>
          <div className="divide-y divide-zinc-100">
            {RESUME_DATA.experience.map((role, index) => (
              <article
                key={role.company}
                className={`break-inside-avoid ${
                  index === 0 ? "pb-7 print:pb-3.5" : "py-7 print:py-3.5"
                } last:pb-0`}
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div>
                    <h3 className="inline-flex items-center gap-2 text-[18px] font-semibold tracking-[-0.02em] text-zinc-950 print:text-[11pt]">
                      <CompanyMark logo={role.logo} />
                      <span>{role.company}</span>
                    </h3>
                    <p className="mt-0.5 text-[14px] font-medium text-zinc-700 print:text-[9.5pt]">
                      {role.position}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-baseline gap-2.5 sm:flex-col sm:items-end sm:gap-0.5">
                    <span className="font-mono text-[12px] tabular-nums text-zinc-500 print:text-[8.5pt]">
                      {role.start} — {role.end}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400 print:text-[8pt]">
                      {role.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-3.5 space-y-2.5 text-[14.5px] leading-[1.65] text-zinc-600 print:mt-2 print:space-y-1.5 print:text-[8.8pt] print:leading-[1.45]">
                  {role.highlights.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[1px] select-none font-mono text-zinc-300 print:text-zinc-400"
                      >
                        —
                      </span>
                      <span className="text-pretty">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </ResumeSection>

        {/* Education */}
        <ResumeSection id="education" title="Education">
          <div className="space-y-6 print:space-y-3">
            {RESUME_DATA.education.map((edu) => (
              <article
                key={edu.institution}
                className="break-inside-avoid flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <div>
                  <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-zinc-950 print:text-[10.5pt]">
                    {edu.institution}
                  </h3>
                  <p className="mt-0.5 text-[14px] text-zinc-600 print:text-[9pt]">
                    {edu.degree} {edu.area}
                    {edu.distinction ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="mx-2 text-zinc-300"
                        >
                          ·
                        </span>
                        <span className="font-medium text-zinc-900">
                          {edu.distinction}
                        </span>
                      </>
                    ) : null}
                  </p>
                </div>

                <span className="shrink-0 font-mono text-[12px] tabular-nums text-zinc-500 print:text-[8.5pt]">
                  {edu.start} — {edu.end}
                </span>
              </article>
            ))}
          </div>
        </ResumeSection>

        {/* Projects */}
        <ResumeSection id="projects" title="Projects">
          <div className="divide-y divide-zinc-100">
            {RESUME_DATA.projects.map((project, index) => (
              <article
                key={project.name}
                className={`break-inside-avoid ${
                  index === 0 ? "pb-6 print:pb-3" : "py-6 print:py-3"
                } last:pb-0`}
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-zinc-950 print:text-[10.5pt]">
                    <span>{project.name}</span>
                    {project.subtitle ? (
                      <span className="ml-2 text-[13.5px] font-normal text-zinc-500 print:text-[9pt]">
                        {project.subtitle}
                      </span>
                    ) : null}
                  </h3>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex shrink-0 items-center gap-0.5 font-mono text-[12px] text-zinc-500 transition-colors hover:text-zinc-950 print:text-[8.5pt]"
                  >
                    <span className="group-hover:underline group-hover:decoration-zinc-950 group-hover:underline-offset-4">
                      {project.linkLabel}
                    </span>
                    <ArrowUpRight className="h-3 w-3 text-zinc-400 transition-transform group-hover:translate-x-[1px] group-hover:-translate-y-[1px] group-hover:text-zinc-950 print:hidden" />
                  </a>
                </div>

                <ul className="mt-3 space-y-2 text-[14.5px] leading-[1.65] text-zinc-600 print:mt-1.5 print:space-y-1 print:text-[8.8pt] print:leading-[1.45]">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[1px] select-none font-mono text-zinc-300 print:text-zinc-400"
                      >
                        —
                      </span>
                      <span className="text-pretty">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </ResumeSection>

        {/* Technologies */}
        <ResumeSection id="technologies" title="Technologies">
          <dl className="space-y-3 print:space-y-1.5">
            {RESUME_DATA.technologies.map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-1 gap-1 sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-4 print:grid-cols-[100px_1fr]"
              >
                <dt className="font-mono text-[12px] font-medium text-zinc-500 print:text-[8.5pt]">
                  {group.label}
                </dt>
                <dd className="text-[14.5px] leading-[1.6] text-zinc-900 print:text-[9pt]">
                  {group.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </ResumeSection>

        {/* Leadership */}
        <ResumeSection id="leadership" title="Leadership">
          <div className="space-y-6 print:space-y-3">
            {RESUME_DATA.leadership.map((item) => (
              <article key={item.role} className="break-inside-avoid">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div>
                    <h3 className="text-[15.5px] font-semibold tracking-[-0.015em] text-zinc-950 print:text-[10pt]">
                      {item.role}
                    </h3>
                    <p className="text-[13.5px] text-zinc-500 print:text-[8.8pt]">
                      {item.organization}
                    </p>
                  </div>

                  <span className="shrink-0 font-mono text-[12px] tabular-nums text-zinc-500 print:text-[8.5pt]">
                    {item.period}
                  </span>
                </div>

                <p className="mt-2 text-pretty text-[14px] leading-[1.65] text-zinc-600 print:mt-1 print:text-[8.8pt] print:leading-[1.45]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </ResumeSection>

        {/* Footer */}
        <footer className="mt-16 flex items-center justify-between border-t border-zinc-200 pt-6 font-mono text-[11px] text-zinc-400 print:hidden">
          <span>
            {RESUME_DATA.name} · {RESUME_DATA.location}
          </span>
          <a
            href={RESUME_DATA.website.href}
            className="transition-colors hover:text-zinc-950"
          >
            {RESUME_DATA.website.label}
          </a>
        </footer>
      </main>
    </div>
  );
}
