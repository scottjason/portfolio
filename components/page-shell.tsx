import Link from "next/link";
import type { ReactNode } from "react";

/** Centered reading column with a heading and a close link back to the home page. */
export function PageShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-214 flex-1 px-5 pb-20 pt-8 leading-relaxed md:px-11 md:pb-28 md:pt-16 md:text-lg md:leading-relaxed">
      <div className="flex animate-rise items-center justify-between border-b border-line pb-1">
        <h1 className="text-[clamp(0.9375rem,4.6vw,1.125rem)] tracking-[0.2em] text-accent md:text-2xl md:tracking-[0.25em]">
          {title}
        </h1>
        <Link
          href="/"
          aria-label="Close and go back home"
          className="-mr-3 p-3 text-accent transition-colors hover:text-white print:hidden"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 stroke-current">
            <path d="M1 1l14 14M15 1L1 15" fill="none" strokeWidth="1.25" />
          </svg>
        </Link>
      </div>
      {children}
    </main>
  );
}
