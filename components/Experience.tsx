import { motion } from "@/components/MotionCompat";

const Experience = () => {
  const companies = [
    "Inner Compass",
    "NamuLabs",
    "NinoHairs",
    "Tongston Group",
  ];

  return (
    <section
      id="experience"
      className="px-4 py-28 mx-auto max-w-containerxs lgl:py-36 border-b border-white/10"
    >
      <div className="eyebrow mb-4">01 / Selected experience</div>
      <h2 className="text-4xl md:text-6xl font-extrabold tracking-[-.07em]">Where I have worked.</h2>
      <p className="mt-5 max-w-xl text-textDark">Collaborating with teams and founders to make digital products clearer, faster, and more useful.</p>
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
          {companies.map((name) => (
            <motion.li
              key={name}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="flex items-center justify-between py-6 border-b border-white/10 text-xl md:text-2xl font-titleFont font-semibold tracking-tight text-textDark hover:text-textLight transition-colors duration-300 cursor-default"
            >
              <span>{name}</span><span className="eyebrow">01—04</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Experience;
