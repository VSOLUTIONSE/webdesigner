"use client";

import { rifthub, drmoz, olaWiwy, medspa } from "@/lib/assets";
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
    name: "Med Aesthetics",
    title: "A clinic website that works as hard as you do",
    img: medspa,
    features: [
      "Answers clients 24/7",
      "Trained on Clinic PDFs",
      "No Made-Up Answers",
      "Booking CTA Links",
      "Admin-Only Knowledge Base",
      "Bespoke Clinical-Luxury Design",
      "Fast on any device",
      "Privacy & Terms Pages",
    ],
    link: "https://med-aesthetics.vercel.app/",
    desc: [
      "A premium online home that wins trust and turns visitors into bookings.",
      "An AI assistant answers clients instantly at any hour — on-message, fully clinic-controlled, handling repetitive enquiries while the team is with patients.",
    ],
  },
  {
    title: "Rift Hub",
    img: rifthub,
    features: ["AI Storytelling & Cinematic Generation", "Brand Films & UGC", "Prompt Engineering", "Smooth Scrolling Animations"],
    link: "https://rifthub-seven.vercel.app/",
    desc: "A personal portfolio website designed to showcase AI-generated cinematic films, commercials, and UGC-style content. Built to attract brands looking for engaging, results-driven content across platforms like TikTok, Instagram Reels, and YouTube.",
  },
  {
    title: "Dr Moz Aesthetics",
    img: drmoz,
    features: ["Video Hero Section", "Treatments Catalog", "Shopping Cart", "Booking Flow", "Paystack Payments", "GSAP Animations"],
    link: "https://drmozaesthetics.vercel.app/",
    desc: "A premium booking web app for a doctor-led skin clinic in Smethwick, Birmingham (UK). Features a treatments catalog of 18 treatments across 4 categories, a localStorage-persisted shopping cart, a complete booking flow with Paystack payment integration, and GSAP scroll-triggered reveals.",
  },
  {
    title: "OLA-Wear-It-Your-Way",
    img: olaWiwy,
    features: ["WordPress Ecommerce", "Product Catalog", "Shopping Cart", "Customer Accounts", "Mobile-First Design", "Inclusive Branding"],
    link: "https://olawearityourway.com/",
    desc: "A modern WordPress ecommerce website for a premium satin lifestyle brand offering stylish bonnets, robes, and pyjamas designed for comfort, hair protection, and everyday self-care. Features clean responsive design, product categories for bonnets, robes, and pyjamas, with product pages including descriptions, prices, sizes, colours, and key benefits.",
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
                 <div className="eyebrow mb-3">0{index + 1} / Case study</div>
                 <h3 className="text-2xl md:text-4xl font-bold tracking-[-.05em]">{project.title}</h3>
              </div>
               <div className="flex flex-col gap-3 bg-[#18231b] border border-white/10 text-sm md:text-base p-5 md:p-6 rounded-2xl text-textDark leading-relaxed">
                {(Array.isArray(project.desc) ? project.desc : [project.desc]).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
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
