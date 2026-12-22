import Link from "next/link";
import { Fragment } from "react";
import { navItems, socialLinks } from "@/app/site";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

export function SiteHeader() {
  return (
    <header className="relative z-10 animate-fade bg-black/60 print:hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-4 md:hidden">
        <Link href="/" className="uppercase leading-none">
          <span className="block text-xl tracking-[0.3em] text-accent">scott jason</span>
          <span className="mt-1.5 block text-[0.6875rem] tracking-[0.27em]">
            senior staff engineer
          </span>
        </Link>
        <MobileMenu />
      </div>

      <div className="mx-auto hidden w-[92%] max-w-[1600px] md:block lg:w-[85%]">
        <div className="flex justify-between border-b border-line px-[2%] pb-1.5 pt-4 tracking-[0.18em]">
          <Link href="/">
            scott jason <span className="text-accent">/ portfolio</span>
          </Link>
          <p>
            san francisco <span className="text-accent">/ remote</span>
          </p>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-line px-[2%] py-5">
          <nav aria-label="Main" className="col-start-2">
            <ul className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] lg:gap-4 lg:text-sm">
              {navItems.map(({ label, href }, i) => (
                <Fragment key={label}>
                  {i > 0 && (
                    <li aria-hidden="true" className="font-normal text-white/80">
                      ›
                    </li>
                  )}
                  <li>
                    <NavLink
                      href={href}
                      className="relative transition-colors after:absolute after:-inset-x-1.5 after:-inset-y-3 hover:text-accent aria-[current=page]:text-accent"
                    >
                      {label}
                    </NavLink>
                  </li>
                </Fragment>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-4 justify-self-end lg:gap-5">
            {socialLinks.map(({ label, href, icon }) => (
              <li key={label}>
                <NavLink
                  href={href}
                  aria-label={label}
                  className="relative block text-white/80 transition-colors after:absolute after:-inset-2 hover:text-accent"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
                    <path d={icon} />
                  </svg>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
