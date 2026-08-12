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
            <div className="pill mb-2">Independent frontend developer · Lagos / remote</div>
            <h1 className="flex flex-col text-5xl font-extrabold leading-[.9] tracking-[-.07em] sm:text-6xl md:text-8xl font-titleFont">
              <span>
                Frontend
                <span className="text-textGold lgl:text-8xl">.</span>
              </span>
                <span className="text-textGold">Developer<span className="text-textLight">.</span></span>
            </h1>
            <p className="max-w-[42ch] text-base text-textDark">
              I turn sharp ideas into fast, expressive interfaces that help ambitious teams move from first impression to meaningful action.
            </p>
          </ContainerAnimated>

          <ContainerInset
            className="w-full max-w-5xl py-4 shadow-2xl"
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
