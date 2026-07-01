"use client";

import { AboutSection } from "@/components/about-section";
import { Appear } from "@/components/appear";
import { HeroSection } from "@/components/hero-section";
import { MobileNavMenu } from "@/components/mobile-nav-menu";
import { TextWithSkeleton } from "@/components/text-with-skeleton";
import { getPageBackground } from "@/lib/hero-data";
import { navLinks, siteName } from "@/lib/nav-links";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const cities = [
  { name: "Paris", timezone: "Europe/Paris" },
  { name: "New York", timezone: "America/New_York" },
  { name: "Tokyo", timezone: "Asia/Tokyo" },
];

function getCityTime(timezone: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

function subscribeLargeScreen(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia("(min-width: 1024px)");
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getLargeScreenSnapshot() {
  return window.matchMedia("(min-width: 1024px)").matches;
}

function getLargeScreenServerSnapshot() {
  return false;
}

const smoothTransition =
  "transition-[background-color,transform,opacity] duration-700 ease-in-out";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isLargeScreen = useSyncExternalStore(
    subscribeLargeScreen,
    getLargeScreenSnapshot,
    getLargeScreenServerSnapshot,
  );
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  const [activeNav, setActiveNav] = useState("Home");
  const [activeCity, setActiveCity] = useState("Paris");
  const [cityTimes, setCityTimes] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      cities.map((city) => [city.name, getCityTime(city.timezone)]),
    ),
  );
  const aboutSectionRef = useRef<HTMLElement>(null);

  const pageBackground = getPageBackground(hoveredImage);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.style.backgroundColor = pageBackground;

    return () => {
      document.body.style.backgroundColor = "";
    };
  }, [pageBackground]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCityTimes(
        Object.fromEntries(
          cities.map((city) => [city.name, getCityTime(city.timezone)]),
        ),
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`w-full text-black ${smoothTransition}`}
      style={{ backgroundColor: pageBackground }}
    >
      <nav
        className={`fixed top-0 w-full z-50 lg:bg-transparent ${smoothTransition}`}
        style={{ backgroundColor: isLargeScreen ? "transparent" : pageBackground }}
      >
        <Appear triggerOnLoad duration={1.2} y={-6} className="w-full">
          <div className="flex items-center justify-between md:justify-start px-4 sm:px-6 lg:px-12 h-12">
          <TextWithSkeleton lines={1} className="text-sm sm:text-base font-normal opacity-75">
            <Link
              href="/"
              className="hover:opacity-60 transition-opacity duration-500 ease-in-out"
            >
              {siteName}
            </Link>
          </TextWithSkeleton>

          <div className="hidden md:flex gap-8 lg:gap-10 items-center md:ml-12 lg:ml-16">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="group flex items-center gap-2 text-sm font-normal hover:opacity-60 transition-opacity duration-500 ease-in-out cursor-pointer opacity-75"
                onClick={() => setActiveNav(label)}
              >
                  <span className="text-black">
                    [
                    <span
                      className={`inline-block w-2 h-2 bg-black mx-1 rounded-full align-middle transition-opacity duration-500 ease-in-out ${
                        activeNav === label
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
            <span className="text-black">
              [
              <span
                className={`inline-block w-2 h-2 bg-black mx-1 rounded-full align-middle transition-opacity duration-500 ease-in-out ${
                  menuOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              />
              ]
            </span>
            Menu
          </button>
          </div>
        </Appear>

        <MobileNavMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          backgroundColor={pageBackground}
          className="border-black/10"
          linkClassName="text-sm font-normal opacity-75 hover:opacity-60 transition-opacity duration-500 ease-in-out"
        />
      </nav>

      <HeroSection
        aboutSectionRef={aboutSectionRef}
        onHoverChange={setHoveredImage}
      />

      <AboutSection ref={aboutSectionRef} className="relative z-0 mt-12 lg:mt-16" />

      <Appear
        triggerOnLoad
        delay={0.45}
        duration={1.25}
        y={10}
        className="hidden lg:flex fixed bottom-0 left-0 pl-4 pb-4 flex-col gap-0 z-40"
      >
        {cities.map((city, index) => (
          <div key={city.name} className="flex flex-col items-start">
            <button
              type="button"
              className="group flex items-center gap-0 m-0 p-0 text-sm font-normal opacity-80 hover:opacity-60 transition-opacity duration-500 ease-in-out cursor-pointer text-left"
              onClick={() => setActiveCity(city.name)}
            >
              <span className="inline-flex items-center text-black">
                <span>[</span>
                <span className="inline-flex w-2.5 items-center justify-center shrink-0">
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-black transition-opacity duration-500 ease-in-out ${
                      activeCity === city.name
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </span>
                <span>]</span>
              </span>
              <span className="ml-0.5">
                <TextWithSkeleton as="span" lines={1} delay={0.2 + index * 0.05}>
                  {city.name}
                </TextWithSkeleton>
              </span>
            </button>
            {activeCity === city.name && (
              <span
                className="text-base opacity-80 tabular-nums mt-0 mb-1"
                suppressHydrationWarning
              >
                {cityTimes[city.name] ?? "--:--:--"}
              </span>
            )}
          </div>
        ))}
      </Appear>
    </div>
  );
}
