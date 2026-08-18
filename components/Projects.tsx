"use client";

import { VALanding, landingPromptEng, landingRiftStories, varysoft } from "@/lib/assets";
import Image from "next/image";
import { motion } from "motion/react";

const projects = [
  {
    title: "Landing for VA",
    img: VALanding,
    features: ["Enquiry-led CTA", "Service showcase", "Responsive layout", "Conversion path"],
    link: "https://my-bee-s.vercel.app/",
    desc: "Made a virtual assistant’s offer easier to understand at a glance, with a confident path from first impression to enquiry.",
  },
  {
    title: "Portfolio Prompt Engineer",
    img: landingPromptEng,
    features: ["Case-study sections", "Portfolio showcase", "Accessible hierarchy", "SEO-ready structure"],
    link: "https://myaipromptengineer.vercel.app/",
    desc: "Turned a technical personal brand into a clear offer with a focused narrative and accessible visual hierarchy.",
  },
  {
    title: "Rift Stories",
    img: landingRiftStories,
    features: ["Story publishing", "Contact & form handling", "GA4 analytics", "Audience engagement"],
    link: "https://riftstories.vercel.app/",
    desc: "Created a story-led platform that gives an African creator a more memorable way to share and grow an audience.",
  },
  {
    title: "VarySoft Technologies",
    img: varysoft,
    features: ["Service overview", "Lead capture", "Trust-focused copy", "Scannable layout"],
    link: "https://varysofttechnologies.vercel.app/",
    desc: "Shaped a broad software offer into a clearer digital front door built for trust, scanning, and action.",
  },
];

const Projects = () => {
  return (
    <section id="project" className="py-28 mx-auto max-w-container lgl:px-10 border-b border-white/10">
      <div className="flex items-end justify-between gap-6 mb-16">
        <div><div className="eyebrow mb-4">02 / Selected work</div><h2 className="text-4xl md:text-6xl font-extrabold tracking-[-.07em]">Built for brands<br className="hidden md:block" /> that move.</h2></div>
        <a href="mailto:femmaje@gmail.com" className="pill hidden md:block hover:border-textGold hover:text-textGold">Get in touch ↗</a>
      </div>
      <div className="flex flex-col items-center justify-center w-full gap-24">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col gap-8 w-full ${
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
                 <div className="eyebrow mb-3">0{index + 1} / Case study</div>
                 <h3 className="text-2xl md:text-4xl font-bold tracking-[-.05em]">{project.title}</h3>
              </div>
               <p className="bg-[#18231b] border border-white/10 text-sm md:text-base p-5 md:p-6 rounded-2xl text-textDark leading-relaxed">
                {project.desc}
              </p>
              <ul
                className={`flex flex-wrap gap-1 text-xs tracking-wide md:text-sm font-titleFont md:gap-2 text-textDark ${
                  index % 2 === 0 ? "xl:justify-end" : ""
                }`}
              >
                 {project.features.map((feature) => (
                   <li className="pill" key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="flex gap-4 text-2xl">
                <a
                  className="duration-300 hover:text-textGreen"
                  href={project.link}
                  target="_blank"
                >
                   <span className="text-sm font-semibold tracking-wide">View live project ↗</span>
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
