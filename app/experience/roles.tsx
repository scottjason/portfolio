import { Fragment } from "react";
import type { Role } from "./jobs";

function RoleEntry({ title, dates, details, stack }: Role) {
  const [start, end] = dates.split(" to ");

  return (
    <>
      <div className="flex flex-col gap-x-6 md:flex-row md:items-baseline md:justify-between">
        <h3 className="uppercase tracking-[0.1em] text-mist">{title}</h3>
        <p className="shrink-0 text-sm tracking-wide text-white/75 md:text-base">
          {start} to{" "}
          {end === "Present" ? (
            <span className="ml-0.5 rounded bg-mist/20 px-2 py-0.5 text-white/90">{end}</span>
          ) : (
            end
          )}
        </p>
      </div>
      {details.length > 0 && (
        <div className="mt-4 space-y-4 text-pretty md:mt-5 md:space-y-5">
          {details.map((detail) => (
            <p key={detail}>{detail}</p>
          ))}
        </div>
      )}
      <ul
        aria-label="Tech stack"
        className={`${details.length > 0 ? "mt-6" : "mt-4"} flex flex-wrap gap-x-2.5 gap-y-1 text-sm tracking-wide text-mist md:text-base`}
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
    </>
  );
}

// The rail sits in the page margin from `md` up, so the copy keeps the same left edge as other jobs.
const row = "relative pl-9 md:pl-0";
const rail = "absolute left-0 w-[23px] md:-left-10";

/** One company, several roles: a rail that climbs from the first role up to the latest. */
function CareerClimb({ roles }: { roles: Role[] }) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className={`${rail} bottom-0 top-[0.8125em] overflow-hidden mask-b-from-[calc(100%-10rem)]`}
      >
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-accent/35" />
        <div className="absolute inset-0 animate-climb opacity-0">
          <div className="absolute left-1/2 top-0 h-32 w-0.5 -translate-x-1/2 rounded-full bg-linear-to-b from-accent to-transparent" />
        </div>
      </div>

      {roles.map((role, i) => (
        <Fragment key={role.title}>
          {i > 0 && (
            <div aria-hidden="true" className="relative my-7 h-[23px] md:my-8">
              <span
                className={`${rail} grid h-[23px] place-items-center overflow-hidden rounded-full border border-accent/60 bg-black`}
              >
                <svg
                  viewBox="0 0 12 12"
                  className="size-3 animate-lift fill-none stroke-accent"
                  // Lower steps lift first, as the light reaches them.
                  style={{ animationDelay: `${((roles.length - i) / roles.length) * 5.25 - 0.4}s` }}
                >
                  <path d="M6 10.5v-9M2.5 5 6 1.5 9.5 5" strokeWidth="1.25" />
                </svg>
              </span>
            </div>
          )}
          <div className={row}>
            <span
              aria-hidden="true"
              className={`${rail} top-[calc(0.8125em-4.5px)] grid h-[9px] place-items-center`}
            >
              {i === 0 && (
                <span className="absolute size-[9px] animate-arrive rounded-full bg-accent opacity-0" />
              )}
              <span
                className={`relative size-[9px] rounded-full border border-accent ${i === 0 ? "bg-accent" : "bg-black"}`}
              />
            </span>
            <RoleEntry {...role} />
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export function Roles({ roles }: { roles: Role[] }) {
  return (
    <div className="mt-8">
      {roles.length > 1 ? <CareerClimb roles={roles} /> : <RoleEntry {...roles[0]} />}
    </div>
  );
}
