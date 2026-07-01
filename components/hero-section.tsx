"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Appear } from "@/components/appear";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { TextWithSkeleton } from "@/components/text-with-skeleton";
import {
  defaultHeadline,
  heroImages,
  image4Headline,
} from "@/lib/hero-data";
import { getWorkHrefForHeroImage } from "@/lib/work-data";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import {
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const smoothTransition =
  "transition-[background-color,transform,opacity] duration-700 ease-in-out";

const DESKTOP_BREAKPOINT = "(min-width: 1024px)";

function getImageHeadline(imageId: number) {
  const image = heroImages.find((item) => item.id === imageId);
  if (!image) return image4Headline;

  return { title: image.title, description: image.note };
}

const imageHeadlines = heroImages.map((image) => getImageHeadline(image.id));

function getImageRotation(image: (typeof heroImages)[number]) {
  return "rotation" in image ? image.rotation : 0;
}

function renderDesktopHeroImage(image: (typeof heroImages)[number]) {
  const rotation = getImageRotation(image);

  if (rotation === 0) {
    return (
      <ImageWithSkeleton
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="block h-auto"
        style={{ width: image.desktopWidth }}
        sizes="490px"
      />
    );
  }

  return (
    <div
      className="relative overflow-hidden"
      style={{
        width: image.desktopWidth,
        aspectRatio: `${image.height} / ${image.width}`,
      }}
    >
      <div
        className="absolute left-1/2 top-1/2 h-full w-auto origin-center"
        style={{
          aspectRatio: `${image.width} / ${image.height}`,
          transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
        }}
      >
        <ImageWithSkeleton
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover"
          sizes="490px"
        />
      </div>
    </div>
  );
}

function subscribeLargeScreen(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(DESKTOP_BREAKPOINT);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getLargeScreenSnapshot() {
  return window.matchMedia(DESKTOP_BREAKPOINT).matches;
}

function getLargeScreenServerSnapshot() {
  return false;
}

type HeroSectionProps = {
  className?: string;
  aboutSectionRef?: RefObject<HTMLElement | null>;
  onHoverChange?: (imageId: number | null) => void;
};

export function HeroSection({
  className,
  aboutSectionRef,
  onHoverChange,
}: HeroSectionProps) {
  const isLargeScreen = useSyncExternalStore(
    subscribeLargeScreen,
    getLargeScreenSnapshot,
    getLargeScreenServerSnapshot,
  );
  const [hoveredImage, setHoveredImageState] = useState<number | null>(null);
  const headlineContainerRef = useRef<HTMLDivElement>(null);
  const defaultHeadlineRef = useRef<HTMLHeadingElement>(null);
  const imageHeadlineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const isFirstHeadlineRender = useRef(true);
  const headlineTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const isHeadlineHiddenRef = useRef(false);
  const [showHeadlineSkeleton, setShowHeadlineSkeleton] = useState(true);

  const setHoveredImage = (imageId: number | null) => {
    setHoveredImageState(imageId);
    onHoverChange?.(imageId);
  };

  useEffect(() => {
    if (!isLargeScreen || !aboutSectionRef) return;

    gsap.registerPlugin(ScrollTrigger);

    const aboutEl = aboutSectionRef.current;
    const headlineEl = headlineContainerRef.current;
    if (!aboutEl || !headlineEl) return;

    gsap.set(headlineEl, { autoAlpha: 1, display: "block" });

    const trigger = ScrollTrigger.create({
      trigger: aboutEl,
      start: "top 95%",
      end: "top 70%",
      scrub: 0.55,
      onUpdate: (self) => {
        if (hoveredImage !== null) return;

        const opacity = 1 - self.progress;
        isHeadlineHiddenRef.current = opacity <= 0.05;

        gsap.set(headlineEl, {
          autoAlpha: opacity,
          display: opacity > 0 ? "block" : "none",
        });
      },
    });

    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
    };
  }, [aboutSectionRef, hoveredImage, isLargeScreen]);

  const activeHeroImage = isLargeScreen ? hoveredImage : null;

  useEffect(() => {
    if (isLargeScreen) return;

    const timeout = window.setTimeout(() => setShowHeadlineSkeleton(false), 420);

    return () => window.clearTimeout(timeout);
  }, [isLargeScreen]);

  useEffect(() => {
    if (!isLargeScreen) return;
    if (isHeadlineHiddenRef.current && activeHeroImage === null) return;

    const defaultEl = defaultHeadlineRef.current;
    const containerEl = headlineContainerRef.current;
    const headlineEls = imageHeadlineRefs.current;

    if (!defaultEl || !containerEl || headlineEls.length < heroImages.length) return;

    if (isFirstHeadlineRender.current) {
      isFirstHeadlineRender.current = false;
      gsap.set(containerEl, {
        autoAlpha: 0,
        maxWidth: "28rem",
        top: "50%",
        yPercent: -50,
      });
      gsap.set(defaultEl, { autoAlpha: 0, y: 8 });
      headlineEls.forEach((el) => el && gsap.set(el, { autoAlpha: 0 }));

      gsap
        .timeline({ defaults: { ease: "power2.out" } })
        .to(containerEl, { autoAlpha: 1, duration: 1.2 }, 0)
        .to(
          defaultEl,
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.35,
            onStart: () => setShowHeadlineSkeleton(false),
          },
          0.18,
        );

      return;
    }

    const showInfo = activeHeroImage !== null;

    if (showInfo) {
      isHeadlineHiddenRef.current = false;
      gsap.set(containerEl, { autoAlpha: 1, display: "block" });
    }

    headlineTimelineRef.current?.kill();

    const timeline = gsap.timeline({
      defaults: { ease: "power1.inOut", duration: 0.35 },
    });

    timeline.to(defaultEl, { autoAlpha: showInfo ? 0 : 1 }, showInfo ? 0.2 : 0);

    heroImages.forEach((image, index) => {
      const el = headlineEls[index];
      if (!el) return;

      timeline.to(el, { autoAlpha: activeHeroImage === image.id ? 1 : 0 }, 0);
    });

    timeline.to(
      containerEl,
      {
        maxWidth: showInfo ? "36rem" : "28rem",
        top: showInfo ? "32%" : "50%",
        yPercent: showInfo ? 0 : -50,
      },
      0,
    );

    headlineTimelineRef.current = timeline;
  }, [activeHeroImage, isLargeScreen]);

  useLayoutEffect(() => {
    if (!isLargeScreen) return;

    gsap.registerPlugin(ScrollTrigger);

    const imageEls = imageLinkRefs.current.filter(
      (el): el is HTMLAnchorElement => el !== null,
    );
    if (!imageEls.length) return;

    gsap.set(imageEls, { autoAlpha: 0, y: 14 });

    const triggers = imageEls.map((el, index) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 94%",
        once: true,
        onEnter: () => {
          gsap.to(el, {
            autoAlpha: 1,
            y: 0,
            duration: 1.35,
            delay: index * 0.1,
            ease: "power2.out",
          });
        },
      }),
    );

    ScrollTrigger.refresh();

    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [isLargeScreen]);

  return (
    <section
      id="works"
      className={`relative overflow-hidden px-4 pb-16 pt-20 sm:px-6 lg:min-h-screen lg:px-12 lg:pb-24 lg:pt-16 ${className ?? ""}`}
    >
      <div
        ref={headlineContainerRef}
        className="relative z-30 mx-auto mb-10 w-full max-w-md lg:fixed lg:left-12 lg:top-1/2 lg:mb-0 lg:mx-0"
      >
        {showHeadlineSkeleton && (
          <div
            className="absolute inset-0 z-10 flex flex-col gap-3 pointer-events-none lg:max-w-md"
            aria-hidden
          >
            <Skeleton className="h-6 w-full rounded-sm bg-black/5 sm:h-7 md:h-8" />
            <Skeleton className="h-6 w-[88%] rounded-sm bg-black/5 sm:h-7 md:h-8" />
            <Skeleton className="h-6 w-[72%] rounded-sm bg-black/5 sm:h-7 md:h-8" />
          </div>
        )}
        <h1
          ref={defaultHeadlineRef}
          className="text-center text-lg font-normal leading-tight tracking-tight opacity-80 sm:text-xl md:text-2xl lg:text-justify"
        >
          {defaultHeadline}
        </h1>

        {imageHeadlines.map((headline, index) => (
          <div
            key={heroImages[index].id}
            ref={(el) => {
              imageHeadlineRefs.current[index] = el;
            }}
            className="invisible absolute top-0 left-0 hidden w-full lg:block"
          >
            <h2 className="mb-4 text-lg font-normal leading-tight tracking-tight opacity-80 sm:text-xl md:text-2xl text-justify">
              {headline.title}
            </h2>
            <p className="text-sm leading-relaxed opacity-80 sm:text-base text-justify">
              {headline.description}
            </p>
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col gap-10 lg:hidden">
        {heroImages.map((image, index) => (
          <Appear key={image.id} delay={index * 0.12} duration={1.3} y={14} className="w-full">
            <Card
              className="overflow-hidden rounded-sm border-0 bg-transparent py-0 ring-0"
              onMouseEnter={() => setHoveredImage(image.id)}
              onMouseLeave={() => setHoveredImage(null)}
            >
            <Link href={getWorkHrefForHeroImage(image.id)} className="block">
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-sm">
                <div
                  className={cn(
                    "h-full w-full",
                    getImageRotation(image) !== 0 && "absolute inset-0 origin-center",
                  )}
                  style={
                    getImageRotation(image) !== 0
                      ? {
                          transform: `rotate(${getImageRotation(image)}deg) scale(1.34)`,
                        }
                      : undefined
                  }
                >
                  <ImageWithSkeleton
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 448px"
                  />
                </div>
              </div>
              <div className="mt-4 px-1 sm:px-2">
                <TextWithSkeleton lines={1} delay={index * 0.08} className="mb-2">
                  <h2 className="text-base font-medium opacity-80">{image.title}</h2>
                </TextWithSkeleton>
                <TextWithSkeleton lines={3} delay={index * 0.08 + 0.06}>
                  <p className="text-sm leading-relaxed opacity-80 sm:text-base text-justify">
                    {image.note}
                  </p>
                </TextWithSkeleton>
              </div>
            </Link>
          </Card>
          </Appear>
        ))}
      </div>

      <div className="relative z-10 hidden lg:grid lg:w-full lg:grid-cols-[28rem_1fr] lg:gap-x-16 lg:pt-2">
        <div aria-hidden className="hidden lg:block" />

        <div className="flex flex-col gap-14 pr-8 xl:pr-12">
          {heroImages.map((image, index) => (
            <Link
              key={image.id}
              ref={(el) => {
                imageLinkRefs.current[index] = el;
              }}
              href={getWorkHrefForHeroImage(image.id)}
              className={`cursor-pointer overflow-hidden ${smoothTransition} ${
                image.align === "right"
                  ? "self-end"
                  : image.align === "center"
                    ? "self-center"
                    : "self-start"
              }`}
              style={{
                backgroundColor:
                  hoveredImage === image.id
                    ? image.id === 3
                      ? "rgba(188, 193, 154, 1)"
                      : image.id === 4
                        ? "rgba(99, 144, 207, 1)"
                        : "rgba(205, 211, 168, 1)"
                    : "transparent",
                transform: hoveredImage === image.id ? "scale(1.02)" : "scale(1)",
                transformOrigin: "center",
              }}
              onMouseEnter={() => setHoveredImage(image.id)}
              onMouseLeave={() => setHoveredImage(null)}
            >
              {renderDesktopHeroImage(image)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
