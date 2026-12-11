"use client";

import { rifthub, drmoz, olaWiwy, medspa, hashmedia } from "@/lib/assets";
import Image, { type StaticImageData } from "next/image";
import { motion } from "motion/react";

type Project = {
  name?: string;
  title: string;
  img: StaticImageData;
  features: string[];
  link: string;
  desc: string | string[];
};

const projects: Project[] = [
  {
    title: "OLA-Wear-It-Your-Way",
    img: olaWiwy,
    features: [
      "WordPress Ecommerce",
      "Product Catalog",
      "Shopping Cart",
      "Customer Accounts",
      "Mobile-First Design",
      "Inclusive Branding",
    ],
    link: "https://olawearityourway.com/",
    desc: "A WordPress ecommerce site for a satin lifestyle brand selling bonnets, robes, and pyjamas. Product pages carry descriptions, prices, sizes, colours, and benefits, and the categories keep the catalogue easy to browse.",
  },
  {
    title: "Hash Media",
    img: hashmedia,
    features: [
      "WordPress Conversion",
      "Agency Redesign",
      "Lead Capture Forms",
      "Service & Pricing Pages",
      "Responsive Build",
      "CMS Content",
    ],
    link: "https://hashmedia.agency/hashmedia-wp-conversion/",
    desc: "A redesign for Hash Media, a Sydney digital marketing agency doing targeted outreach, lead generation, and SEO. Bold gradient hero, oversized display type, and a full set of service and work pages, then rebuilt in WordPress so the team can publish its own case studies and posts.",
  },
  {
    title: "Dr Moz Aesthetics",
    img: drmoz,
    features: [
      "Video Hero Section",
      "Treatments Catalog",
      "Shopping Cart",
      "Booking Flow",
      "Paystack Payments",
      "GSAP Animations",
    ],
    link: "https://drmozaesthetics.vercel.app/",
    desc: "A booking web app for a doctor-led skin clinic in Smethwick, Birmingham. 18 treatments across 4 categories, a cart that keeps what you picked, a full booking flow paid through Paystack, and GSAP scroll reveals.",
  },
  {
    name: "Med Aesthetics",
    title: "A clinic site that answers at 2am",
    img: medspa,
    features: [
      "Answers clients 24/7",
      "Trained on Clinic PDFs",
      "No Made-Up Answers",
      "Booking CTA Links",
      "Admin-Only Knowledge Base",
      "Clinical-luxury design",
      "Fast on any device",
      "Privacy & Terms Pages",
    ],
    link: "https://med-aesthetics.vercel.app/",
    desc: [
      "A clinic website built to turn visitors into bookings, with treatment pages, pricing, and privacy pages included.",
      "An AI assistant answers the routine questions straight from the clinic's own documents, at any hour, and hands real cases to the team.",
    ],
  },
  {
    title: "Rift Hub",
    img: rifthub,
    features: [
      "AI Storytelling & Cinematic Generation",
      "Brand Films & UGC",
      "Prompt Engineering",
      "Smooth Scrolling Animations",
    ],
    link: "https://rifthub-seven.vercel.app/",
    desc: "A portfolio for an AI filmmaker: cinematic films, brand spots, and UGC-style clips, with the work playing full-screen. Built for brands booking content for TikTok, Instagram Reels, and YouTube.",
  },
];

const Projects = () => {
  return (
    <section
      id="project"
      className="py-28 mx-auto max-w-container lgl:px-10 border-b border-white/10"
    >
      <div className="flex items-end justify-between gap-6 mb-16">
        <div>
          <div className="eyebrow mb-4">Selected work</div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-[-.07em]">
            Sites I've built
            <br className="hidden md:block" /> and shipped.
          </h2>
        </div>
        <a
          href="mailto:femmaje@gmail.com"
          className="pill hidden md:block hover:border-textGold hover:text-textGold"
        >
          Get in touch
        </a>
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
                  alt={project.name ?? project.title}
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
                <div className="eyebrow mb-3">Case study</div>
                <h3 className="text-2xl md:text-4xl font-bold tracking-[-.05em]">
                  {project.title}
                </h3>
              </div>
              <div className="flex flex-col gap-3 bg-[#18231b] border border-white/10 text-sm md:text-base p-5 md:p-6 rounded-2xl text-textDark leading-relaxed">
                {(Array.isArray(project.desc)
                  ? project.desc
                  : [project.desc]
                ).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <ul
                className={`flex flex-wrap gap-1 text-xs tracking-wide md:text-sm font-titleFont md:gap-2 text-textDark ${
                  index % 2 === 0 ? "xl:justify-end" : ""
                }`}
              >
                {project.features.map((feature) => (
                  <li className="pill" key={feature}>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex gap-4 text-2xl">
                <a
                  className="duration-300 hover:text-textGreen"
                  href={project.link}
                  target="_blank"
                >
                  <span className="text-sm font-semibold tracking-wide">
                    See live
                  </span>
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
