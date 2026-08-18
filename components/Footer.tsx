"use client";

import { FaXTwitter } from "react-icons/fa6";
import { SlSocialLinkedin } from "react-icons/sl";
import { TbBrandGithub } from "react-icons/tb";
import { motion } from "motion/react";

const Footer = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col md:flex-row items-start md:items-center justify-between w-full gap-8 py-10 border-t border-white/10"
    >
      <div><p className="font-extrabold tracking-[-.05em] text-xl">F<span className="text-textGold">.</span>E</p><p className="mt-2 text-xs text-textDark">© 2026 Favour Emmanuel. Designed to move businesses forward.</p></div>
      <div className="flex gap-3">
      <a href="https://github.com/VSOLUTIONSE" target="_blank" rel="noreferrer" aria-label="GitHub">
        <span className="w-10 h-10 text-xl bg-bodyColor border-[1px] border-zinc-700 hover:border-textGreen text-zinc-200 rounded-full inline-flex items-center justify-center hover:text-textGreen cursor-pointer hover:-translate-y-2 transition-all duration-300">
          <TbBrandGithub />
        </span>
      </a>

      <a href="https://www.linkedin.com/in/favour-em" target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <span className="w-10 h-10 text-xl bg-bodyColor border-[1px] border-zinc-700 hover:border-textGreen text-zinc-200 rounded-full inline-flex items-center justify-center hover:text-textGreen cursor-pointer hover:-translate-y-2 transition-all duration-300">
          <SlSocialLinkedin />
        </span>
      </a>
      <a href="https://x.com/FOEmmanuel2" target="_blank" rel="noreferrer" aria-label="X">
        <span className="inline-flex items-center justify-center w-10 h-10 text-xl transition-all duration-300 rounded-full cursor-pointer bg-hoverColor hover:text-textGreen hover:-translate-y-2">
          <FaXTwitter />
        </span>
      </a>
      </div>
    </motion.div>
  );
};

export default Footer;
