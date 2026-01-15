import { motion } from "framer-motion";

const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const container = "max-w-6xl mx-auto px-6 md:px-10";

export default function Section({ title, children }) {
  return (
    <motion.section
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${container} py-16 sm:py-20 md:py-24`}
    >
      <div className="mb-10">
        <h2 className="text-3xl font-bold tracking-tight border-l-4 border-emerald-400/40 pl-4">
          {title}
        </h2>
        <div className="mt-4 h-px w-full bg-gradient-to-r from-emerald-400/40 via-white/10 to-transparent" />
      </div>

      <div className="bg-neutral-900/40 rounded-xl p-6 md:p-8 shadow-inner">
        {children}
      </div>
    </motion.section>
  );
}
