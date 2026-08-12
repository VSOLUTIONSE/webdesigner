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
              "radial-gradient(40% 40% at 50% 20%, #0e19ae 0%, #0b1387 22.92%, #080f67 42.71%, #030526 88.54%)",
          }}
          className="flex flex-col items-center justify-center gap-6 px-6 text-textLight"
        >
          <ContainerAnimated className="flex flex-col items-center gap-2 text-center">
            <h1 className="flex flex-col text-4xl font-semibold tracking-tighter sm:text-5xl md:text-7xl font-titleFont">
              <span>
                Frontend
                <span className="text-textGold lgl:text-8xl">.</span>
              </span>
              <span className="text-textGold">Developer</span>
            </h1>
            <p className="max-w-[42ch] text-base text-textDark">
              Building polished, conversion-ready web experiences with modern
              frontend frameworks.
            </p>
          </ContainerAnimated>

          <ContainerInset
            className="w-full max-w-4xl py-4"
            insetYRange={[30, 0]}
            insetXRange={[30, 0]}
            roundednessRange={[500, 12]}
          >
            <HeroVideo src="https://assets.mixkit.co/videos/45378/45378-720.mp4" />
          </ContainerInset>
        </ContainerSticky>
      </ContainerScroll>
    </section>
  )
}

export default HeroScroll
