import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";
import { siteUrl } from "./site";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Scott Jason / Senior Staff Software Engineer",
    template: "%s / Scott Jason",
  },
  description:
    "Scott Jason is an AI native senior staff software engineer working across product, security, harness engineering and loop engineering.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lato.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#content"
          className="sr-only text-sm uppercase tracking-[0.2em] text-accent focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-20 focus:bg-black focus:px-4 focus:py-2"
        >
          skip to content
        </a>
        <SiteHeader />
        {/* The skip link's target. It wraps the page so there is only ever one of it. */}
        <div id="content" className="flex flex-1 flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
