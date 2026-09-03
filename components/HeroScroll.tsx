"use client"

import {
  ContainerAnimated,
  ContainerInset,
  ContainerScroll,
  ContainerSticky,
  HeroVideo,
} from "@/components/ui/animated-video-on-scroll"

const HeroScroll = () => {
  return (
    <section>
      <ContainerScroll className="h-[150vh]">
        <ContainerSticky
          style={{
            background:
              "radial-gradient(55% 55% at 50% 8%, #1e442c 0%, #0d1913 38%, #0b0d0c 82%)",
          }}
          className="studio-grid flex flex-col items-center justify-center gap-8 px-6 text-textLight"
        >
          <ContainerAnimated className="flex flex-col items-center gap-2 text-center">
            <h1 className="flex flex-col text-5xl font-extrabold leading-[.9] tracking-[-.07em] sm:text-6xl md:text-8xl font-titleFont">
              <span>
                Web Experiences
                <span className="text-textGold lgl:text-8xl">.</span>
              </span>
                <span className="text-textGold">That move business<span className="text-textLight">.</span></span>
            </h1>
            <p className="max-w-[42ch] text-base text-textDark">
              I design and build premium websites that make your value clear,
              your brand memorable, and the next step easier to take.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-5 text-left text-xs text-textDark">
              <span><strong className="mr-1 text-2xl font-semibold text-textLight">4+</strong> years in the craft</span>
              <span><strong className="mr-1 text-2xl font-semibold text-textLight">20+</strong> interfaces shipped</span>
              <span><strong className="mr-1 text-2xl font-semibold text-textLight">1:1</strong> senior partnership</span>
            </div>
          </ContainerAnimated>

          <ContainerInset
            className="w-full max-w-5xl py-4 shadow-2xl"
            insetYRange={[30, 0]}
            insetXRange={[30, 0]}
            roundednessRange={[500, 12]}
          >
            <HeroVideo
              src="/assets/videos/designer-desk.mp4"
              preload="auto"
              aria-hidden="true"
              className="saturate-[.92]"
            />
            {/* Brand-cohesion vignette: melts the footage into the hero palette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(85%_85%_at_50%_50%,transparent_52%,rgba(11,13,12,.55)_100%)]"
            />
          </ContainerInset>
        </ContainerSticky>
      </ContainerScroll>
    </section>
  )
}

export default HeroScroll
