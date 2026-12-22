import Link from "next/link";
import type { ComponentProps } from "react";

/** Client-side navigation for internal routes, a plain anchor for everything else. */
export function NavLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  if (href.startsWith("mailto:")) return <a href={href} {...props} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}
