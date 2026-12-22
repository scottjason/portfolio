import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { TextLink } from "@/components/text-link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Scott Jason is a design-oriented, AI native senior staff software engineer with a creative background rooted in music, software and aesthetics.",
};

const section = "animate-rise space-y-5 text-pretty md:space-y-6";

export default function About() {
  return (
    <PageShell title="a few words about me">
      <section className={`${section} mt-8 md:mt-10 [animation-delay:120ms]`}>
        <p>
          I’m a design-oriented, AI native Senior Staff Software Engineer at Gap Inc.
        </p>
        <p className="text-balance text-2xl leading-snug text-mist md:text-[1.75rem] md:leading-snug">
          I have somewhat of an unusual background; a very creative background rooted in music,
          software and aesthetics.
        </p>
        <p>
          I built and deployed my first website in 1999. I had started a{" "}
          <TextLink href="https://en.wikipedia.org/wiki/Thriving_Ivory">band</TextLink> in college
          and needed to develop an online presence.
        </p>
        <p>
          I’ve always been a tinkerer at heart but it wasn’t until midway through my sophomore year
          of college where I found myself actually needing a more robust solution: the first single
          started taking off at radio all over the world.
        </p>
      </section>

      <hr className="my-9 border-line md:my-12" />

      <section className={`${section} [animation-delay:240ms]`}>
        <p>
          Moving forward, I taught myself the fundamentals of basic web development while
          simultaneously working as a professional musician. I used an old PHP framework to build a
          fan community and collected and stored the fan data in a MySQL database. Years later, the
          band was signed and I handed the technical aspect off to the “new media” department of the
          label. The first single went RIAA Certified Gold and won Apple’s vote for{" "}
          <TextLink href="https://www.youtube.com/watch?v=S38-mjy5NtA">
            top 10 most influential songs of the 21st century’s first decade
          </TextLink>
          .
        </p>
        <p>
          I was continuously updating and revamping the site, mostly focusing on frontend as the
          backend didn’t change much once it was set up.
        </p>
        <p>
          A few years later I left the music industry and continued my other{" "}
          <TextLink href="https://hackernoon.com/understanding-functional-programming-with-javascript-41eb3fa8c2a">
            passion for software
          </TextLink>
          . I moved to San Francisco, attended a bootcamp and eventually got my first job as a
          Software Engineer.
        </p>
      </section>

      <hr className="my-9 border-line md:my-12" />

      <section className={`${section} [animation-delay:360ms]`}>
        <p>
          Fast-forward to today and I have more than a decade of professional experience, most of it
          at Gap. I led the rebuild of one of Gap’s largest apps, which made it possible to migrate
          the Loyalty and Rewards program. Later I led the rebuild of an 18-route app that cut load
          times by about 70%.
        </p>
        <p>
          Before Gap, I worked on search and replacements at Instacart, 1-1 video lessons at Savvy,
          and the iPad app behind the intelligent mirrors in Polo Ralph Lauren’s fitting rooms.
        </p>
        <p>
          These days I work AI native: harness engineering, loop engineering and design loops,
          alongside the product itself.
        </p>
        <p>
          As for music, I still release the occasional song and perform one or two shows a year for{" "}
          <TextLink href="https://angelsonthemoon.org">charitable</TextLink> causes.
        </p>
      </section>
    </PageShell>
  );
}
