import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <PageShell title="page not found">
      <div className="mt-8 animate-rise space-y-5 text-pretty [animation-delay:120ms] md:mt-10 md:space-y-6">
        <p>There’s nothing at this address. It may have moved when the site was rebuilt.</p>
        <p>
          <Link
            href="/"
            className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
          >
            Go to the home page
          </Link>
        </p>
      </div>
    </PageShell>
  );
}
