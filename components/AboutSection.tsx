import React from "react";
import { ArrowDownRight } from "@aliimam/icons";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { bioImg, VALanding, landingPromptEng, landingRiftStories } from "@/public/assets";

export function AboutSection() {
  return (
    <section
      id="about"
      className="overflow-hidden relative py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl relative z-20 px-6">
        <div className="relative overflow-visible">
          <div className="flex gap-6 bg-[#0b1387]/30 w-full max-w-xl mx-auto h-fit p-10 items-end text-xl font-bold md:text-2xl lg:text-3xl">
            <div className="font-semibold text-xl text-textLight">
              <div>/ HTML &amp; CSS</div>
              <div>/ REACT &amp; NEXT.JS</div>
              <div>/ TAILWIND CSS</div>
            </div>
          </div>
          <div className="hidden md:flex absolute right-0 top-0 w-fit max-h-[500px] bg-[#0b1387]/30">
            <Image
              src={bioImg}
              alt="Profile"
              className="h-[400px] w-auto object-cover grayscale"
              priority
              sizes="400px"
            />
            <div className="text-left p-2 rotate-180 [writing-mode:vertical-rl] text-xs font-medium tracking-widest text-textGold">
              FRONTEND DEVELOPER
            </div>
          </div>
          <div className="flex md:hidden justify-center mt-6 bg-[#0b1387]/30">
            <Image
              src={bioImg}
              alt="Profile"
              className="h-[300px] w-auto object-cover grayscale"
              sizes="300px"
            />
            <div className="text-left p-2 rotate-180 [writing-mode:vertical-rl] text-xs font-medium tracking-widest text-textGold">
              FRONTEND DEVELOPER
            </div>
          </div>
        </div>

        <div className="md:mt-[450px] mt-10">
          <p className="mx-auto max-w-2xl font-mono text-center text-sm font-medium tracking-wide md:text-base text-textDark">
            BUILDING POLISHED, CONVERSION-READY LANDING PAGES
            <br />
            AND MULTI-PAGE WEBSITES WITH MODERN
            <br />
            FRONTEND FRAMEWORKS AND PIXEL-PERFECT CRAFT
          </p>
        </div>
        <div className="flex justify-center pt-6">
          <a href="mailto:femmaje@gmail.com">
            <Button
              size={"lg"}
              className="border border-textGold text-textGold bg-transparent hover:bg-hoverColor rounded-[40px]"
            >
              Get in touch
            </Button>
          </a>
        </div>

          <div className="hidden md:flex mt-20 items-end justify-between">
          <div className="relative">
            <div className="w-60 h-36 shadow-lg border border-textGold/20 rounded-md overflow-hidden mb-8 md:mb-0">
            <Image
              src={landingRiftStories}
              alt="Rift Stories"
              className="w-full h-full object-cover"
              sizes="240px"
            />
            </div>
            <div className="w-60 h-36 absolute left-6 -top-6 shadow-lg border border-textGold/20 rounded-md overflow-hidden mb-8 md:mb-0">
              <Image
                src={landingPromptEng}
                alt="Portfolio Prompt Engineer"
                className="w-full h-full object-cover"
                sizes="240px"
              />
            </div>
            <div className="w-60 h-36 absolute left-12 -top-12 shadow-lg border border-textGold/20 rounded-md overflow-hidden mb-8 md:mb-0">
              <Image
                src={VALanding}
                alt="Landing for VA"
                className="w-full h-full object-cover"
                sizes="240px"
              />
            </div>
          </div>
          <div>
            <div className="flex items-center md:justify-end gap-2">
              <span className="text-lg font-medium tracking-wider text-textDark">
                RECENT WORK
              </span>
              <ArrowDownRight className="w-6 h-6 text-textGold" />
            </div>

            <div className="mt-3 md:text-right">
              <h2 className="text-3xl md:text-5xl uppercase tracking-[-4px] text-textLight">
                Pixel-Perfect Frontend
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute block dark:block inset-0 z-0"
        style={{
          backgroundImage: `
        linear-gradient(to right, #1e3a5f 1px, transparent 1px),
        linear-gradient(to bottom, #1e3a5f 1px, transparent 1px)
      `,
          backgroundSize: "20px 20px",
          backgroundPosition: "0 0, 0 0",
          maskImage: `
        repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)
      `,
          WebkitMaskImage: `
 repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)
      `,
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />
    </section>
  );
}
