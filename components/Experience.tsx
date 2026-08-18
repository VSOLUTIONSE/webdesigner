"use client";

import { motion } from "motion/react";

const Experience = () => {
  const companies = [
    {
      name: "Inner Compass",
      focus: "Product clarity",
      outcome: "Helping a growing team make the path from idea to useful interface easier to follow.",
    },
    {
      name: "NamuLabs",
      focus: "Digital experience",
      outcome: "Turning a technical offer into a calmer, more approachable experience for its audience.",
    },
    {
      name: "NinoHairs",
      focus: "Brand presence",
      outcome: "Making a personal brand feel more distinct, considered, and ready for the next customer.",
    },
    {
      name: "Tongston Group",
      focus: "Business story",
      outcome: "Bringing focus to a broad offer so the right people can understand where they fit.",
    },
  ];

  return (
    <section
      id="experience"
      className="px-4 py-28 mx-auto max-w-containerxs lgl:py-36 border-b border-white/10"
    >
        <div className="eyebrow mb-4">02 / Selected experience</div>
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-[-.07em]">Work shaped around people.</h2>
        <p className="mt-5 max-w-xl text-textDark">I work best with teams and founders who want more than a beautiful screen — they want a clearer offer and a better path to yes.</p>
      <div className="grid md:grid-cols-2 gap-x-16 mt-14 border-t border-white/10">
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="grid md:grid-cols-2 gap-x-16 w-full"
        >
          {companies.map((company, index) => (
            <motion.li
              key={company.name}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="flex flex-col items-start gap-3 border-b border-white/10 py-7 text-textDark transition-colors duration-300 cursor-default hover:text-textLight"
            >
              <span className="flex w-full items-center justify-between text-xl font-semibold tracking-tight text-textLight md:text-2xl">
                {company.name}
                <span className="eyebrow">0{index + 1}</span>
              </span>
              <span className="eyebrow text-textGold/80">{company.focus}</span>
              <span className="max-w-lg text-sm leading-relaxed text-textDark">{company.outcome}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Experience;
