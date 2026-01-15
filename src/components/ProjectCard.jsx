import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

export default function ProjectCard({ title, desc, tech, link }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="border border-white/10 bg-gradient-to-br from-neutral-900/70 to-neutral-800/40 p-6 rounded-xl shadow-md hover:shadow-xl"
    >
      <h3 className="font-semibold text-xl">{title}</h3>
      <p className="text-neutral-400 mt-2">{desc}</p>

      <div className="flex flex-wrap gap-2 mt-3 text-xs text-neutral-300">
        {tech.split(",").map((t) => (
          <span key={t} className="px-2 py-1 bg-white/5 rounded-full">
            {t.trim()}
          </span>
        ))}
      </div>

      <motion.a
        whileHover={{ x: 4 }}
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-4 hover:text-neutral-300 transition"
      >
        <FaGithub /> View Code
      </motion.a>
    </motion.div>
  );
}
