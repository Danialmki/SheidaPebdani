"use client";

import { useEffect, useState } from "react";

type TypingTextProps = {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  as?: "p" | "a";
  href?: string;
};

export function TypingText({
  text,
  className,
  speed = 22,
  delay = 0,
  as = "p",
  href,
}: TypingTextProps) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    let interval: ReturnType<typeof setInterval> | undefined;

    const startTimer = setTimeout(() => {
      interval = setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));

        if (index >= text.length) {
          clearInterval(interval);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(startTimer);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, delay]);

  if (as === "a") {
    return (
      <a href={href} className={className}>
        {displayed}
      </a>
    );
  }

  return <p className={className}>{displayed}</p>;
}

export function getTypingDelay(text: string, speed = 22, gap = 60) {
  return text.length * speed + gap;
}
