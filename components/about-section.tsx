"use client";

import { Appear } from "@/components/appear";
import { TextWithSkeleton } from "@/components/text-with-skeleton";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

const education = [
  {
    degree: "Master of Fine Arts Candidate",
    detail: "",
    school: "University of Houston",
    year: "--",
  },
  {
    degree: "Bachelor of Arts",
    detail: "",
    school: "University of Houston",
    year: "--",
  },
] as const;

type AboutSectionProps = {
  className?: string;
};

export const AboutSection = forwardRef<HTMLElement, AboutSectionProps>(
  function AboutSection({ className = "" }, ref) {
    return (
      <section
        ref={ref}
        id="about"
        className={cn(
          "relative bg-black text-white px-4 sm:px-6 lg:px-12 pt-16 pb-24 lg:pt-12 lg:pb-20 flex flex-col lg:flex-row lg:items-start min-h-[100vh]",
          className,
        )}
      >
        <div className="w-full lg:w-1/2 lg:pr-16 flex flex-col lg:pt-0 mt-[5%]">
          <Appear duration={1.3} y={10}>
            <TextWithSkeleton
              lines={1}
              skeletonClassName="bg-white/10"
              className="text-lg sm:text-xl md:text-2xl opacity-40 tracking-widest uppercase mb-6"
            >
              <p>About Me</p>
            </TextWithSkeleton>
          </Appear>
          <Appear delay={0.14} duration={1.3} y={10}>
            <TextWithSkeleton
              lines={4}
              delay={0.1}
              skeletonClassName="bg-white/10"
              className="text-sm sm:text-base leading-normal opacity-70 text-justify"
            >
              <p>
                Sheida Pebdani is an Iranian artist based in the United States. She is currently
                pursuing a Master of Fine Arts in Interdisciplinary Practices and Emerging Forms. Her
                work draws from Persian art, architecture, landscape, and ecological concerns, using
                research-based processes to develop abstract and semi-abstract visual languages.
              </p>
            </TextWithSkeleton>
          </Appear>
        </div>

        <div className="w-full lg:w-1/2 mt-[20%] flex flex-col lg:pb-0 scale-[0.8] origin-top-right">
          <Appear delay={0.1} duration={1.3} y={10}>
            <TextWithSkeleton
              lines={1}
              skeletonClassName="bg-white/10"
              className="text-[0.9rem] sm:text-[1rem] md:text-[1.2rem] opacity-40 tracking-widest uppercase mb-8 text-right"
            >
              <p>Education</p>
            </TextWithSkeleton>
          </Appear>
          <div className="flex flex-col gap-1.5">
            {education.map(({ degree, detail, school, year }, index) => (
              <Appear key={degree} delay={index * 0.08} duration={1.2} y={8}>
                <TextWithSkeleton
                  lines={2}
                  delay={index * 0.06}
                  skeletonClassName="bg-white/10"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm leading-normal opacity-70">{degree}</p>
                      {detail ? (
                        <p className="text-sm leading-normal opacity-40 mt-0.5">{detail}</p>
                      ) : null}
                      <p className="text-sm leading-normal opacity-40 mt-0.5">{school}</p>
                    </div>
                    <span className="text-sm leading-normal opacity-30 shrink-0">{year}</span>
                  </div>
                </TextWithSkeleton>
              </Appear>
            ))}
          </div>
        </div>
      </section>
    );
  },
);
