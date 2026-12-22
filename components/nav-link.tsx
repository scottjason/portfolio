"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** Client-side navigation for internal routes, a plain anchor for files and everything else. */
export function NavLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const pathname = usePathname();

  if (href.startsWith("/") && !href.endsWith(".pdf")) {
    return <Link href={href} aria-current={pathname === href ? "page" : undefined} {...props} />;
  }
  if (href.startsWith("mailto:")) return <a href={href} {...props} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}
