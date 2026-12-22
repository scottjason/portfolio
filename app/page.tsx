import Image from "next/image";
import hero from "@/public/hero.jpg";
import { resumeUrl } from "./site";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center md:pb-28">
      <div className="fixed inset-0 -z-10 overflow-hidden">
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
        an ai native product engineer who builds the product and the{" "}
        <span className="text-accent">harness</span> behind it
      </p>

      <p className="mt-6 animate-rise text-balance text-[0.8125rem] leading-relaxed tracking-[0.1em] text-white/90 [animation-delay:400ms] md:text-base md:tracking-[0.18em]">
        <span className="hidden sm:inline">
          product <span className="text-accent">/</span>{" "}
        </span>
        harness engineering <span className="text-accent">/</span> loop engineering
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
