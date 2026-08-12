import { AboutSection } from "@/components/AboutSection";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
// import RightSide from "@/components/RightSide"; 
import Head from "next/head";
import HeroScroll from "@/components/HeroScroll";

export default function Home() {
  return (
    <>
      <Head>
        <title>Frontend Developer | Portfolio</title>
        <meta name="description" content="Frontend developer portfolio showcasing modern web experiences" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo.ico" />
      </Head>
        <main className="w-full overflow-x-hidden font-bodyFont bg-bodyColor text-textLight">
        <Navbar />
        <HeroScroll />
          <div className="w-full mx-auto px-5 md:px-10">
          <AboutSection />
          <Experience />
          <Projects />
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}
