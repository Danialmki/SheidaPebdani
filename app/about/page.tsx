"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AboutSection } from "@/components/about-section";
import { MobileNavMenu } from "@/components/mobile-nav-menu";
import { navLinks, siteName } from "@/lib/nav-links";

const smoothTransition =
  "transition-[background-color,border-color,color,opacity] duration-700 ease-in-out";

export default function AboutPage() {
  const aboutSectionRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative h-[100vh] bg-black text-white overflow-hidden">
      <nav
        className={`fixed top-0 w-full z-50 bg-transparent border-b border-transparent ${smoothTransition}`}
      >
        <div className="flex items-center justify-between md:justify-start px-4 sm:px-6 lg:px-12 h-12">
          <Link
            href="/"
            className="text-sm sm:text-base font-normal opacity-75 hover:opacity-60 transition-opacity duration-500 ease-in-out"
          >
            {siteName}
          </Link>

          <div className="hidden md:flex gap-8 lg:gap-10 items-center md:ml-12 lg:ml-16">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="group flex items-center gap-2 text-sm font-normal hover:opacity-60 transition-opacity duration-500 ease-in-out opacity-75"
              >
                <span className="text-white">
                  [
                  <span
                    className={`inline-block w-2 h-2 bg-white mx-1 rounded-full align-middle transition-opacity duration-500 ease-in-out ${
                      label === "About"
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  />
                  ]
                </span>
                {label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="md:hidden group flex items-center gap-2 text-sm font-normal hover:opacity-60 transition-opacity duration-500 ease-in-out cursor-pointer opacity-75"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className="text-white">
              [
              <span
                className={`inline-block w-2 h-2 bg-white mx-1 rounded-full align-middle transition-opacity duration-500 ease-in-out ${
                  menuOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              />
              ]
            </span>
            Menu
          </button>
        </div>

        <MobileNavMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          backgroundColor="black"
          className="border-white/10"
          linkClassName="text-sm font-normal opacity-75 hover:opacity-60 transition-opacity duration-500 ease-in-out"
        />
      </nav>

      <AboutSection ref={aboutSectionRef} className="h-full min-h-0" />
    </div>
  );
}
