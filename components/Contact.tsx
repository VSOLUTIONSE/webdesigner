import { motion } from "@/components/MotionCompat";

const Contact = () => {
  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center gap-5 py-32 mx-auto max-w-contentContainer xl:py-44"
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center text-lg font-semibold tracking-wide font-titleFont text-textGold"
      >
        <span className="eyebrow">03 / Start a conversation</span>
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl font-semibold sml:text-5xl font-titleFont"
        >Let’s build something<br className="md:hidden" /> considered.</motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-[600px] text-center text-textDark leading-relaxed"
      >
        
        Building conversion-ready landing pages, waitlist sites, and
        multi-page web experiences with modern frontend frameworks.
        Open to freelance opportunities and AI-assisted frontend work.
      </motion.p>

      <motion.a
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        href="mailto:femmaje@gmail.com"
      >
        <button className="w-40 mt-6 text-sm tracking-wider duration-300 border rounded-md h-14 border-textGold font-titleFont text-textGold hover:bg-hoverColor">
          Send an email ↗
        </button>
      </motion.a>
    </section>
  );
};

export default Contact;
