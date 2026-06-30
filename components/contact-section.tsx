"use client";

import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { cn } from "@/lib/utils";
import { getTypingDelay, TypingText } from "@/components/typing-text";
import { useEffect, useRef, useState } from "react";

type ContactSectionProps = {
  className?: string;
  autoStart?: boolean;
};

const TYPING_SPEED = 22;
const LINE_GAP = 60;

const studioAddressLabel = "Studio Address";
const addressLine1 = "4224 Elgin St";
const addressLine2 = "Houston, TX 77004";
const addressLine3 = "United States";
const emailLabel = "Email";
const emailAddress = "Sheida.Pebdani@gmail.com";

const addressLine1Delay = getTypingDelay(studioAddressLabel, TYPING_SPEED, LINE_GAP);
const addressLine2Delay =
  addressLine1Delay + getTypingDelay(addressLine1, TYPING_SPEED, LINE_GAP);
const addressLine3Delay =
  addressLine2Delay + getTypingDelay(addressLine2, TYPING_SPEED, LINE_GAP);
const addressLine4Delay =
  addressLine3Delay + getTypingDelay(addressLine3, TYPING_SPEED, LINE_GAP);
const emailLabelDelay = addressLine4Delay + LINE_GAP;
const emailAddressDelay =
  emailLabelDelay + getTypingDelay(emailLabel, TYPING_SPEED, LINE_GAP);

export function ContactSection({ className, autoStart = false }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasStarted, setHasStarted] = useState(autoStart);

  useEffect(() => {
    if (autoStart) return;

    const contactEl = sectionRef.current;
    if (!contactEl) return;

    let hasTriggered = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (hasTriggered || !entry.isIntersecting) return;

        hasTriggered = true;
        setHasStarted(true);
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(contactEl);
    return () => observer.disconnect();
  }, [autoStart]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={cn("min-h-[100svh] flex flex-col lg:flex-row", className)}
    >
      <div className="flex flex-1 flex-col justify-center bg-white px-4 py-16 text-right text-black sm:px-6 lg:w-1/2 lg:px-12 lg:py-0">
        {hasStarted && (
          <div className="space-y-8">
            <div>
              <TypingText
                text={studioAddressLabel}
                speed={TYPING_SPEED}
                className="mb-3 text-sm uppercase tracking-widest opacity-40 sm:text-base"
              />
              <TypingText
                text={addressLine1}
                speed={TYPING_SPEED}
                delay={addressLine1Delay}
                className="text-sm leading-normal opacity-70 sm:text-base"
              />
              <TypingText
                text={addressLine2}
                speed={TYPING_SPEED}
                delay={addressLine2Delay}
                className="text-sm leading-normal opacity-70 sm:text-base"
              />
              <TypingText
                text={addressLine3}
                speed={TYPING_SPEED}
                delay={addressLine3Delay}
                className="text-sm leading-normal opacity-70 sm:text-base"
              />
            </div>
            <div>
              <TypingText
                text={emailLabel}
                speed={TYPING_SPEED}
                delay={emailLabelDelay}
                className="mb-3 text-sm uppercase tracking-widest opacity-40 sm:text-base"
              />
              <TypingText
                text={emailAddress}
                speed={TYPING_SPEED}
                delay={emailAddressDelay}
                as="a"
                href="mailto:Sheida.Pebdani@gmail.com"
                className="text-sm leading-normal opacity-70 transition-opacity duration-500 ease-in-out hover:opacity-50 sm:text-base"
              />
            </div>
          </div>
        )}
      </div>

      <div className="relative hidden min-h-[30vh] flex-1 bg-black lg:block lg:w-1/2">
        <div className="absolute bottom-10 left-8 h-[32%] w-[22%] lg:bottom-14 lg:left-12">
          <ImageWithSkeleton
            src="/image5.jpeg"
            alt="Studio artwork"
            fill
            className="object-contain object-left-bottom"
            sizes="15vw"
            skeletonClassName="bg-white/10"
          />
        </div>
      </div>
    </section>
  );
}
