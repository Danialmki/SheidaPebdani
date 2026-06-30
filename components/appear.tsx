"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react";

type AppearProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  ease?: string;
  once?: boolean;
  triggerOnLoad?: boolean;
};

const defaultEase = "power2.out";

export function Appear({
  children,
  className,
  delay = 0,
  duration = 1.25,
  y = 12,
  ease = defaultEase,
  once = true,
  triggerOnLoad = false,
}: AppearProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { autoAlpha: 0, y });

    if (triggerOnLoad) {
      const tween = gsap.to(el, {
        autoAlpha: 1,
        y: 0,
        duration,
        delay,
        ease,
      });

      return () => {
        tween.kill();
      };
    }

    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      once,
      onEnter: () => {
        gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          duration,
          delay,
          ease,
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [delay, duration, ease, once, triggerOnLoad, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
