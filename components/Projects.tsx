import {
  VALanding,
  landingPromptEng,
  landingRiftStories,
  varysoft,
} from "@/public/assets";
import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { RxOpenInNewWindow } from "react-icons/rx";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Landing for VA",
    img: VALanding,
    tech: ["HTML5", "CSS3 (Flexbox/Grid)", "JavaScript", "React", "Tailwind CSS"],
    link: "https://my-bee-s.vercel.app/",
    desc: "Portfolio landing page for a Virtual assistant.",
  },
  {
    title: "Portfolio Prompt Engineer",
    img: landingPromptEng,
    tech: ["React", "Figma to Code", "Tailwind CSS", "Responsive Design", "SEO & WCAG"],
    link: "https://myaipromptengineer.vercel.app/",
    desc: "AI prompt engineer.",
  },
  {
    title: "Rift Stories",
    img: landingRiftStories,
    tech: ["Next.js", "JavaScript", "Tailwind CSS", "Form Handling", "Analytics (GA4)"],
    link: "https://riftstories.vercel.app/",
    desc: "Rift stories african creator.",
  },
  {
    title: "VarySoft Technologies",
    img: varysoft,
    tech: ["React", "Tailwind", "Core Web Vitals", "Form Integration", "NextAuth"],
    link: "https://varysofttechnologies.vercel.app/",
    desc: "ALL-in-one software provider.",
  },
];

const Projects = () => {
  return (
    <section id="project" className="py-24 mx-auto max-w-container lgl:px-20">
      <SectionTitle title="Some Things I have Built" titleNo="03" />
      <div className="flex flex-col items-center justify-center w-full mt-10 gap-28">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col gap-6 w-full ${
              index % 2 === 0 ? "xl:flex-row" : "xl:flex-row-reverse"
            }`}
          >
            <a
              className="relative w-full h-auto xl:w-1/2 group"
              href={project.link}
              target="_blank"
            >
              <div>
                <Image
                  className="object-contain w-full h-full"
                  src={project.img}
                  alt={project.title}
                  sizes="(max-width: 1280px) 100vw, 50vw"
                />
              </div>
            </a>
            <div
              className={`z-10 flex flex-col w-full gap-6 justify-between xl:w-1/2 ${
                index % 2 === 0
                  ? "items-start text-left xl:items-end xl:text-right xl:-ml-16"
                  : "items-start text-left xl:-mr-16"
              }`}
            >
              <div>
                <h3 className="text-xl md:text-2xl font-bold">{project.title}</h3>
              </div>
              <p className="bg-[#0b1387]/30 text-sm md:text-base p-2 md:p-6 rounded-md text-textDark">
                {project.desc}
              </p>
              <ul
                className={`flex flex-wrap gap-1 text-xs tracking-wide md:text-sm font-titleFont md:gap-2 text-textDark ${
                  index % 2 === 0 ? "xl:justify-end" : ""
                }`}
              >
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="flex gap-4 text-2xl">
                <a
                  className="duration-300 hover:text-textGreen"
                  href={project.link}
                  target="_blank"
                >
                  <RxOpenInNewWindow />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
