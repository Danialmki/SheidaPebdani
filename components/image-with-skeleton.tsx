"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import Image, { type ImageProps } from "next/image";
import { useEffect, useState } from "react";

type ImageWithSkeletonProps = ImageProps & {
  skeletonClassName?: string;
};

export function ImageWithSkeleton({
  className,
  skeletonClassName,
  onLoad,
  onLoadingComplete,
  fill,
  width,
  height,
  style,
  src,
  ...props
}: ImageWithSkeletonProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  const aspectRatio =
    !fill && width && height ? `${width} / ${height}` : undefined;

  const markLoaded = () => {
    setLoaded(true);
  };

  return (
    <div
      className={cn("relative", fill ? "h-full w-full" : "block overflow-hidden")}
      style={
        fill
          ? undefined
          : {
              width: style?.width,
              aspectRatio,
            }
      }
    >
      {!loaded && (
        <Skeleton
          className={cn("absolute inset-0 rounded-sm", skeletonClassName)}
          aria-hidden
        />
      )}
      <Image
        {...props}
        src={src}
        fill={fill}
        width={width}
        height={height}
        style={style}
        className={cn(
          className,
          "transition-opacity duration-700 ease-out",
          loaded ? "opacity-100" : "opacity-0",
        )}
        onLoad={(event) => {
          markLoaded();
          onLoad?.(event);
        }}
        onLoadingComplete={(image) => {
          markLoaded();
          onLoadingComplete?.(image);
        }}
      />
    </div>
  );
}
