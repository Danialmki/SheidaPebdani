"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useEffect, useState, type ReactNode } from "react";

type TextWithSkeletonProps = {
  children: ReactNode;
  className?: string;
  skeletonClassName?: string;
  lines?: number;
  delay?: number;
  as?: "div" | "span" | "p";
};

export function TextWithSkeleton({
  children,
  className,
  skeletonClassName,
  lines = 1,
  delay = 0,
  as: Tag = "div",
}: TextWithSkeletonProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setReady(true), delay + 180);

    return () => window.clearTimeout(timeout);
  }, [delay]);

  if (!ready) {
    return (
      <Tag className={cn("flex flex-col gap-2", className)} aria-hidden>
        {Array.from({ length: lines }).map((_, index) => (
          <Skeleton
            key={index}
            className={cn(
              "h-[0.95em] rounded-sm bg-black/5",
              index === lines - 1 && lines > 1 && "w-[82%]",
              skeletonClassName,
            )}
          />
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={cn("transition-opacity duration-700 ease-out", className)}>
      {children}
    </Tag>
  );
}
