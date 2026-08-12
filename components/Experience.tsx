import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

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
      className="px-4 py-10 mx-auto max-w-containerxs lgl:py-24"
    >
      <SectionTitle title="Where I have Worked" titleNo="" />
      <div className="flex justify-center mt-10">
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="flex flex-col items-center gap-6"
        >
          {companies.map((name) => (
            <motion.li
              key={name}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="text-2xl md:text-3xl font-titleFont font-semibold tracking-wide text-textDark hover:text-textGold transition-colors duration-300 cursor-default"
            >
              {name}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Experience;
