import { AboutSection } from "@/components/AboutSection";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import HeroScroll from "@/components/HeroScroll";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden font-bodyFont bg-bodyColor text-textLight">
      <Navbar />
      <HeroScroll />
      <div className="w-full mx-auto px-5 md:px-10">
        <AboutSection />
        <Services />
        <Experience />
        <Projects />
        <Process />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}