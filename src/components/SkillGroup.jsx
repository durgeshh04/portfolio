import { motion } from "framer-motion";

export default function SkillGroup({ title, items }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="border border-white/10 bg-neutral-900/60 p-6 rounded-xl shadow-md hover:shadow-lg"
    >
      <h3 className="font-semibold mb-3 tracking-wide">{title}</h3>
      <ul className="space-y-1 text-neutral-300">
        {items.map((i) => (
          <li key={i}>• {i}</li>
        ))}
      </ul>
    </motion.div>
  );
}
