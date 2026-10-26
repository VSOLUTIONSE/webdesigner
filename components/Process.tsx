"use client";

import { motion } from "motion/react";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We get clear on your audience, offer, and the business problem the website needs to solve.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We agree on what the site says, in what order, and what it should look like.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "I build in small pieces and show you as I go, so you're never waiting on a big reveal.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We test the flows, fix what gets in the way, and hand over a site you can run yourself.",
  },
];

const Process = () => {
  return (
    <section
      id="process"
      className="mx-auto max-w-container border-b border-white/10 py-28 lgl:px-10"
    >
      <div className="mx-auto max-w-3xl text-center">
        <div className="eyebrow mb-4">04 / How we work</div>
        <h2 className="text-4xl font-extrabold tracking-[-.07em] md:text-6xl">
          A clear path from
          <br className="hidden md:block" /> first idea to live site.
        </h2>
      </div>
      <div className="mt-16 grid gap-x-10 gap-y-10 md:grid-cols-2">
        {steps.map((step, index) => (
          <motion.article
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="border-t border-white/10 pt-5"
          >
            <div className="eyebrow">{step.number}</div>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-.04em] text-textLight">
              {step.title}
            </h3>
            <p className="mt-3 max-w-md leading-relaxed text-textDark">
              {step.description}
            </p>
          </motion.article>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <a className="pill transition-colors duration-300 hover:border-textGold hover:text-textGold" href="mailto:femmaje@gmail.com">
          Start a project ↗
        </a>
      </div>
    </section>
  );
};

export default Process;