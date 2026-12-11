"use client";

import { motion } from "motion/react";

const services = [
  {
    title: "Web design & build",
    description:
      "Marketing sites that explain your offer in the first scroll.",
    points: ["Positioning pass", "Responsive build", "Enquiry flows"],
  },
  {
    title: "Brand-led websites",
    description:
      "Sites with a point of view, so you don't look like the template everyone else bought.",
    points: ["Art direction", "Page structure", "Copy that sounds like you"],
  },
  {
    title: "Product interfaces",
    description:
      "App and dashboard screens that make dense information easy to scan.",
    points: ["Flows & wireframes", "Accessible components", "States & errors"],
  },
  {
    title: "Launch polish",
    description:
      "Speed, search basics, and launch fixes for a site that's already built.",
    points: ["Page speed", "SEO basics", "Launch support"],
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="mx-auto max-w-container border-b border-white/10 py-28 lgl:px-10"
    >
      <div className="mb-14 max-w-2xl">
        <div className="eyebrow mb-4">What I do</div>
        <h2 className="text-4xl font-extrabold tracking-[-.07em] md:text-6xl">
          Four ways to
          <br className="hidden md:block" /> work together.
        </h2>
        <p className="mt-5 max-w-xl leading-relaxed text-textDark">
          Looking good is the floor. I start with what the site has to do for
          you, then design toward that.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.06 }}
            className="group rounded-2xl border border-white/10 bg-[#0d163f]/75 p-6 transition-colors duration-300 hover:border-textGold/60 hover:bg-[#112240]"
          >
            <h3 className="text-2xl font-semibold tracking-[-.05em] text-textLight">
              {service.title}
            </h3>
            <p className="mt-3 max-w-md leading-relaxed text-textDark">
              {service.description}
            </p>
            <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
              {service.points.map((point) => (
                <li
                  key={point}
                  className="text-xs font-medium tracking-wide text-textDark"
                >
                  {point}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Services;