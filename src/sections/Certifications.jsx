import Section from "../components/Section";
import { motion } from "framer-motion";

export default function Certifications() {
  const certs = [
    {
      title: "Full Stack Development Certification",
      org: "Masai School",
      year: "2025",
    },
    {
      title: "Node.js Advanced",
      org: "Udemy",
      year: "2023",
    },
  ];

  return (
    <Section title="Certifications">
      <div className="grid sm:grid-cols-2 gap-6">
        {certs.map((c, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -4 }}
            className="border border-white/10 bg-neutral-900/50 p-5 rounded-lg"
          >
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-neutral-400">{c.org}</p>
            <p className="text-sm text-neutral-500">{c.year}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
