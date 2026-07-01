"use client";

import { artworks, parseArtworkId, type ArtworkId } from "@/lib/work-data";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import gsap from "gsap";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

const smoothTransition =
  "transition-[background-color,opacity] duration-700 ease-in-out";

type WorkSectionProps = {
  className?: string;
  onArtworkChange?: (artworkId: ArtworkId | null) => void;
};

export function WorkSection({ className, onArtworkChange }: WorkSectionProps) {
  const searchParams = useSearchParams();
  const [activeArtworkId, setActiveArtworkId] = useState<ArtworkId | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const [animateListIn, setAnimateListIn] = useState(false);
  const imagesContainerRef = useRef<HTMLDivElement>(null);
  const textPanelRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const listPanelRef = useRef<HTMLUListElement>(null);
  const imagesTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const textTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const listTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasAppliedInitialArtwork = useRef(false);

  const activeArtwork = activeArtworkId
    ? artworks.find((artwork) => artwork.id === activeArtworkId)
    : null;

  const selectArtwork = (artworkId: ArtworkId) => {
    if (isExiting) return;
    setAnimateListIn(false);
    setActiveArtworkId(artworkId);
    onArtworkChange?.(artworkId);
  };

  useLayoutEffect(() => {
    if (hasAppliedInitialArtwork.current) return;

    const initialArtworkId = parseArtworkId(searchParams.get("artwork"));
    if (!initialArtworkId) return;

    hasAppliedInitialArtwork.current = true;
    selectArtwork(initialArtworkId);
  }, [searchParams]);

  const clearSelection = () => {
    if (isExiting || !activeArtworkId) return;

    const textPanel = textPanelRef.current ?? leftContentRef.current;
    const imageEls =
      imagesContainerRef.current?.querySelectorAll<HTMLElement>("[data-work-image]");

    imagesTimelineRef.current?.kill();
    textTimelineRef.current?.kill();
    listTimelineRef.current?.kill();

    setIsExiting(true);

    const exitTimeline = gsap.timeline({
      defaults: { ease: "power1.inOut" },
      onComplete: () => {
        setActiveArtworkId(null);
        onArtworkChange?.(null);
        setIsExiting(false);
        setAnimateListIn(true);
      },
    });

    if (textPanel) {
      exitTimeline.to(
        textPanel,
        { autoAlpha: 0, y: -10, duration: 0.5 },
        0,
      );
    }

    if (imageEls?.length) {
      exitTimeline.to(
        imageEls,
        {
          autoAlpha: 0,
          y: -12,
          scale: 0.985,
          duration: 0.5,
          stagger: { each: 0.07, from: "end" },
        },
        0,
      );
    } else {
      exitTimeline.to({}, { duration: 0.5 }, 0);
    }
  };

  useLayoutEffect(() => {
    const container = imagesContainerRef.current;
    if (!container || !activeArtworkId || isExiting) return;

    const imageEls = container.querySelectorAll<HTMLElement>("[data-work-image]");
    if (!imageEls.length) return;

    imagesTimelineRef.current?.kill();
    gsap.set(imageEls, { autoAlpha: 1, y: 14, scale: 0.985 });

    imagesTimelineRef.current = gsap.timeline().to(imageEls, {
      y: 0,
      scale: 1,
      duration: 1,
      ease: "power1.inOut",
      stagger: {
        each: 0.14,
        ease: "power1.out",
      },
    });

    return () => {
      imagesTimelineRef.current?.kill();
    };
  }, [activeArtworkId, isExiting]);

  useLayoutEffect(() => {
    const textPanel = textPanelRef.current ?? leftContentRef.current;
    if (!textPanel || !activeArtwork || isExiting) return;

    textTimelineRef.current?.kill();
    gsap.set(textPanel, { autoAlpha: 0, y: 10 });

    textTimelineRef.current = gsap.timeline().to(textPanel, {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      ease: "power1.inOut",
    });

    return () => {
      textTimelineRef.current?.kill();
    };
  }, [activeArtwork, activeArtworkId, isExiting]);

  useLayoutEffect(() => {
    const listPanel = listPanelRef.current;
    if (!listPanel || !animateListIn || activeArtworkId) return;

    listTimelineRef.current?.kill();
    gsap.set(listPanel, { autoAlpha: 0, y: 10 });

    listTimelineRef.current = gsap.timeline({
      onComplete: () => setAnimateListIn(false),
    }).to(listPanel, {
      autoAlpha: 1,
      y: 0,
      duration: 0.65,
      ease: "power1.inOut",
    });

    return () => {
      listTimelineRef.current?.kill();
    };
  }, [animateListIn, activeArtworkId]);

  return (
    <section
      id="works"
      className={`min-h-screen relative pt-16 pb-12 px-4 sm:px-6 lg:px-12 ${className ?? ""}`}
    >
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between lg:gap-8">
        <div className="relative z-20 w-full shrink-0 mb-8 lg:mb-0 lg:w-auto lg:max-w-md lg:fixed lg:left-12 lg:top-1/2 lg:-translate-y-1/2">
          {!activeArtwork && !isExiting ? (
            <ul
              ref={listPanelRef}
              className={`flex flex-col gap-2 ${animateListIn ? "invisible" : ""}`}
            >
              {artworks.map((artwork) => (
                <li key={artwork.id}>
                  <button
                    type="button"
                    onClick={() => selectArtwork(artwork.id)}
                    className="group flex items-center gap-2 text-left text-sm font-normal opacity-80 hover:opacity-60 transition-opacity duration-500 ease-in-out cursor-pointer"
                  >
                    <span className="inline-flex items-center text-black">
                      <span>[</span>
                      <span className="inline-flex w-2.5 items-center justify-center shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
                      </span>
                      <span>]</span>
                    </span>
                    <span>{artwork.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : activeArtwork?.description ? (
            <div ref={textPanelRef} className="invisible">
              <button
                type="button"
                onClick={clearSelection}
                disabled={isExiting}
                className="group flex items-center gap-2 text-sm font-normal opacity-70 hover:opacity-50 transition-opacity duration-500 ease-in-out cursor-pointer mb-6 disabled:pointer-events-none"
              >
                <span className="inline-flex items-center text-black">
                  <span>[</span>
                  <span className="inline-flex w-2.5 items-center justify-center shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
                  </span>
                  <span>]</span>
                </span>
                <span>Back</span>
              </button>

              <h2 className="text-sm sm:text-base font-medium leading-tight tracking-tight opacity-70 mb-3 text-justify">
                {activeArtwork.description.title}
              </h2>
              <p className="text-sm font-normal opacity-70 mb-5 text-justify">
                {activeArtwork.description.medium}
              </p>
              <div className="flex flex-col gap-4">
                {activeArtwork.description.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="text-sm leading-relaxed opacity-70 text-justify"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ) : activeArtwork ? (
            <div ref={leftContentRef} className="invisible">
              <button
                type="button"
                onClick={clearSelection}
                disabled={isExiting}
                className="group flex items-center gap-2 text-sm font-normal opacity-70 hover:opacity-50 transition-opacity duration-500 ease-in-out cursor-pointer mb-6 disabled:pointer-events-none"
              >
                <span className="inline-flex items-center text-black">
                  <span>[</span>
                  <span className="inline-flex w-2.5 items-center justify-center shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
                  </span>
                  <span>]</span>
                </span>
                <span>Back</span>
              </button>
              <h2 className="text-sm font-medium opacity-80">{activeArtwork.title}</h2>
            </div>
          ) : null}
        </div>

        <div className="relative z-10 w-full lg:ml-auto lg:pr-8 xl:pr-12">
          <div
            ref={imagesContainerRef}
            className="flex flex-col items-center lg:items-end gap-4"
          >
            {(activeArtwork || isExiting) &&
              artworks
                .find((artwork) => artwork.id === activeArtworkId)
                ?.images.map((image, index) => (
                  <div
                    key={`${activeArtworkId}-${index}`}
                    data-work-image
                    className={`relative w-[min(420px,98vw)] lg:w-[min(336px,42vw)] aspect-4/3 overflow-hidden rounded-sm shrink-0 ${smoothTransition}`}
                  >
                    <ImageWithSkeleton
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 98vw, 336px"
                      skeletonClassName="bg-black/5"
                    />
                  </div>
                ))}
          </div>
        </div>
      </div>
    </section>
  );
}
