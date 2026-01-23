import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import Typewriter from "../components/Typewriter";

const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const container = "max-w-6xl mx-auto px-6 md:px-10";

export default function Hero() {
  return (
    <motion.section
      variants={sectionReveal}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.6 }}
      className={`min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 md:gap-12 px-4 sm:px-6 ${container}`}
    >
      <img
        src="/profile.png"
        alt="Profile"
        className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full object-cover object-[50%_30%] border border-white/20 shadow-xl"
      />

      <div className="text-center md:text-left max-w-xl">
        <span className="inline-block mb-4 px-4 py-1 text-sm border rounded-full text-emerald-400 border-emerald-400/30">
          Open to Opportunities
        </span>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
          Durgesh Chaudhari
        </h1>

        <Typewriter
          roles={[
            "Backend Developer",
            "Full Stack Developer",
            "Software Engineer",
          ]}
        />

        <p className="text-neutral-300 mt-4">
          I design and build scalable backend systems that are reliable,
          performant, and production-ready.
        </p>

        <div className="flex justify-center md:justify-start gap-6 mt-6 text-xl text-neutral-400">
          <a
            aria-label="GitHub"
            href="https://github.com/durgeshh04"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>
          <a
            aria-label="LinkedIn"
            href="https://www.linkedin.com/in/durgesh-chaudhari04/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
          <a
            aria-label="LeetCode"
            href="https://leetcode.com/u/Eagle_04/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaCode />
          </a>
        </div>

        {/* <a
          href="/resume.pdf"
          download
          className="inline-block mt-6 border border-white/20 px-6 py-3 rounded hover:bg-white hover:text-black transition w-full sm:w-auto"
        >
          Download Resume
        </a> */}
      </div>
    </motion.section>
  );
}
