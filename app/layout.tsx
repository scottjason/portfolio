import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: { default: "Scott Jason", template: "%s / Scott Jason" },
  description:
    "Scott Jason is an AI native product engineer who builds the product and the harness behind it.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lato.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
