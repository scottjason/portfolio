import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { TextLink } from "@/components/text-link";
import { jobs } from "./jobs";
import { Roles } from "./roles";

export const metadata: Metadata = {
  title: "Experience",
  description: "The professional experience of Scott Jason, from Stanza and Instacart to Gap Inc.",
};

export default function Experience() {
  return (
    <PageShell title="professional experience">
      <div className="animate-rise [animation-delay:120ms]">
        {jobs.map(({ company, tagline, url, roles, stack }) => (
          <section
            key={company}
            className="border-b border-line-strong py-10 last:border-b-0 last:pb-0 md:py-14"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h2 className="text-xl tracking-[0.12em] text-accent md:text-2xl">{company}</h2>
              {url && (
                <p className="order-last text-sm tracking-wide md:order-none md:text-base">
                  <TextLink href={url}>{url.replace("https://www.", "")}</TextLink>
                </p>
              )}
              <p className="w-full text-sm tracking-wide text-white/75 md:text-base">{tagline}</p>
            </div>

            <Roles roles={roles} />

            <ul
              aria-label="Tech stack"
              className="mt-8 flex flex-wrap gap-x-2.5 gap-y-1 text-sm tracking-wide text-mist md:text-base"
            >
              {stack.map((tech, i) => (
                <li key={tech}>
                  {tech}
                  {i < stack.length - 1 && (
                    <span aria-hidden="true" className="ml-2.5 text-accent">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
