"use client";

import { motion } from "motion/react";

const Experience = () => {
  const companies = [
    {
      name: "OLA-Wear-It-Your-Way",
      focus: "WordPress & payments",
      outcome: "Moved a UK satin brand off a cluttered eBay storefront onto a launched WordPress shop: content organised, Worldpay payments integrated, checked on phone and desktop before go-live.",
    },
    {
      name: "Dr Moz Aesthetics",
      focus: "Launch & testing",
      outcome: "Built and launched a booking site for a skin clinic: 18 treatments organised into categories, Paystack payment step, every flow tested across devices before launch.",
    },
    {
      name: "Med Aesthetics",
      focus: "Content & maintenance",
      outcome: "Keeps a clinic site current: treatment pages, privacy and terms updated as things change, plus an assistant fed from the clinic's own documents.",
    },
    {
      name: "Inner Compass",
      focus: "Content structure",
      outcome: "Rewrote the product pages so visitors know what the tool does before booking a demo.",
    },
    {
      name: "NamuLabs",
      focus: "Technical content",
      outcome: "Turned a technical offer into a site people without the jargon can actually read.",
    },
    {
      name: "NinoHairs",
      focus: "Brand assets",
      outcome: "Rebuilt the site so it finally looks like the work the brand is known for.",
    },
    {
      name: "Tongston Group",
      focus: "Message clarity",
      outcome: "Cut a long list of services down to a homepage that says who it's for.",
    },
  ];

  return (
    <section
      id="experience"
      className="mx-auto max-w-container border-b border-white/10 py-28 lgl:px-10 lgl:py-36"
    >
      <div className="mb-14">
        <div className="eyebrow mb-4">Selected experience</div>
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-[-.07em]">Teams I've worked with.</h2>
        <p className="mt-5 max-w-xl text-textDark">Brands, clinics, and product teams. I care more about whether the site works than whether it wins awards.</p>
      </div>
      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15 } },
        }}
        className="grid md:grid-cols-2 gap-x-16 border-t border-white/10"
      >
        {companies.map((company) => (
          <motion.li
            key={company.name}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="group flex flex-col items-start gap-3 border-b border-white/10 py-7 text-textDark transition-colors duration-300 cursor-default hover:text-textLight"
          >
            <span className="flex w-full items-center gap-4 text-xl font-semibold tracking-tight text-textLight md:text-2xl">
              {company.name}
            </span>
            <span className="eyebrow text-textGold/80">{company.focus}</span>
            <span className="max-w-lg text-sm leading-relaxed text-textDark">{company.outcome}</span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
};

export default Experience;
