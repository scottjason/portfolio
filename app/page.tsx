import type { Metadata } from "next";
import Image from "next/image";
import hero from "@/public/hero.jpg";
import { resumeUrl, siteUrl, socialLinks } from "./site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Structured data: tells search engines who the site is about.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Scott Jason",
  url: siteUrl,
  jobTitle: "Senior Staff Software Engineer",
  worksFor: { "@type": "Organization", name: "Gap Inc." },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of California, Santa Barbara" },
  sameAs: socialLinks.map(({ href }) => href).filter((href) => href.startsWith("https://")),
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center md:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <div className="fixed inset-0 -z-10 overflow-hidden print:hidden">
        <Image
          src={hero}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="(orientation: portrait) 160vh, 100vw"
          className="animate-drift object-cover object-[55%_50%] md:object-center"
        />
        <div className="grain absolute inset-0" />
      </div>

      <h1 className="animate-rise text-[clamp(1.75rem,8.5vw,2.75rem)] font-light leading-tight md:text-[clamp(3rem,4.6vw,4.75rem)]">
        <span className="block text-[1.6em] md:inline md:text-[1em]">hello,</span> my name is scott
        jason
      </h1>

      <hr className="my-6 w-4/5 max-w-[34rem] animate-draw border-line-strong md:my-7" />

      <p className="max-w-[21em] animate-rise text-balance text-xl leading-snug [animation-delay:250ms] md:text-3xl md:leading-snug lg:text-4xl lg:leading-snug">
        an ai native senior staff software engineer
      </p>

      {/* Two lines on phones. From `md` up it is one line, joined by the middle slash. */}
      <p className="mt-6 animate-rise text-[clamp(0.6875rem,3.1vw,0.875rem)] leading-relaxed tracking-[0.06em] text-white/90 [animation-delay:400ms] md:text-base md:tracking-[0.18em]">
        <span className="block md:inline">
          product <span className="text-accent">/</span> security
        </span>{" "}
        <span className="hidden text-accent md:inline">/</span>{" "}
        <span className="block md:inline">
          harness engineering <span className="text-accent">/</span> loop engineering
        </span>
      </p>

      <a
        href={resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 w-full max-w-sm animate-rise rounded border border-accent bg-black px-6 py-4 md:px-9 uppercase tracking-[0.14em] transition-colors duration-300 [animation-delay:550ms] hover:bg-accent hover:text-black md:w-auto"
      >
        download resume
      </a>
    </main>
  );
}
