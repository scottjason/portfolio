"use client";

import { useEffect, useRef, useState } from "react";
import { navItems } from "@/app/site";
import { NavLink } from "./nav-link";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // Tailwind's `md` breakpoint: the menu is hidden above it, so don't leave it open.
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onBreakpoint = () => setOpen(false);

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  const bar =
    "absolute left-1/2 top-1/2 h-px w-8 -translate-x-1/2 bg-accent transition-transform duration-300 ease-out";

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="relative -mr-2 size-12 cursor-pointer"
      >
        <span className={`${bar} ${open ? "rotate-45" : "-translate-y-2"}`} />
        <span className={`${bar} ${open ? "scale-x-0" : ""}`} />
        <span className={`${bar} ${open ? "-rotate-45" : "translate-y-2"}`} />
      </button>

      <nav
        id="mobile-menu"
        aria-label="Main"
        inert={!open}
        className={`absolute inset-x-0 top-full bg-black transition-[clip-path] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "[clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul>
          {navItems.map(({ label, href }) => (
            <li key={label} className="border-b border-line">
              <NavLink
                href={href}
                onClick={() => setOpen(false)}
                className="block py-6 pl-[0.8em] text-center text-xl uppercase tracking-[0.8em] transition-colors hover:text-accent focus-visible:text-accent active:text-accent aria-[current=page]:text-accent"
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
