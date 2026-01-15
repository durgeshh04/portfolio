import Section from "../components/Section";
import { motion } from "framer-motion";

export default function Achievements() {
  const achievements = [
    "Built and deployed multiple production-grade backend systems",
    "Solved 200+ DSA problems on LeetCode",
    "Top performer in internship program",
    "Developed real-time scalable APIs",
  ];

  return (
    <Section title="Achievements">
      <ul className="space-y-4">
        {achievements.map((a, i) => (
          <motion.li
            key={i}
            whileHover={{ x: 4 }}
            className="border border-white/10 bg-neutral-900/50 p-4 rounded-lg text-neutral-300"
          >
            {a}
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
