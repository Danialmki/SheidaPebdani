"use client";

import { navLinks } from "@/lib/nav-links";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

type MobileNavMenuProps = {
  open: boolean;
  onClose: () => void;
  backgroundColor?: string;
  className?: string;
  linkClassName?: string;
};

export function MobileNavMenu({
  open,
  onClose,
  backgroundColor,
  className,
  linkClassName,
}: MobileNavMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const wasOpenRef = useRef(false);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const links = linkRefs.current.filter(
      (link): link is HTMLAnchorElement => link !== null,
    );

    if (!open && !wasOpenRef.current) {
      gsap.set(panel, { display: "none", opacity: 0, y: -8 });
      gsap.set(links, { opacity: 0, y: -6 });
      return;
    }

    timelineRef.current?.kill();

    if (open) {
      wasOpenRef.current = true;
      gsap.set(panel, { display: "flex", opacity: 0, y: -8 });
      gsap.set(links, { opacity: 0, y: -6 });

      timelineRef.current = gsap
        .timeline({
          defaults: { ease: "power1.out" },
          onComplete: () => {
            gsap.set(panel, { clearProps: "opacity,y" });
            gsap.set(links, { clearProps: "opacity,y" });
          },
        })
        .to(panel, { opacity: 1, y: 0, duration: 0.5 }, 0)
        .to(
          links,
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.07 },
          0.12,
        );
    } else {
      wasOpenRef.current = false;

      timelineRef.current = gsap
        .timeline({
          defaults: { ease: "power1.inOut" },
          onComplete: () => {
            gsap.set(panel, { display: "none", clearProps: "opacity,y" });
            gsap.set(links, { clearProps: "opacity,y" });
          },
        })
        .to(
          links,
          {
            opacity: 0,
            y: -4,
            duration: 0.28,
            stagger: { each: 0.05, from: "end" },
          },
          0,
        )
        .to(panel, { opacity: 0, y: -8, duration: 0.38 }, 0.1);
    }

    return () => {
      timelineRef.current?.kill();
    };
  }, [open]);

  return (
    <div
      ref={panelRef}
      className={cn(
        "relative z-[60] md:hidden border-t px-4 py-4 flex-col gap-4",
        open ? "pointer-events-auto" : "pointer-events-none",
        className,
      )}
      style={{ backgroundColor }}
      aria-hidden={!open}
    >
      {navLinks.map(({ label, href }, index) => (
        <Link
          key={label}
          ref={(el) => {
            linkRefs.current[index] = el;
          }}
          href={href}
          className={linkClassName}
          onClick={onClose}
          tabIndex={open ? 0 : -1}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
