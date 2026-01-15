import Section from "../components/Section";

const competencies = [
  "API Design & Architecture",
  "System Scalability",
  "Database Optimization",
  "Caching Strategies",
  "Authentication Systems",
  "Performance Engineering",
];

export default function CoreCompetencies() {
  return (
    <Section title="Core Competencies">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {competencies.map((item) => (
          <div
            key={item}
            className="border border-white/10 bg-neutral-900/50 p-4 rounded-lg"
          >
            <p className="text-neutral-300">{item}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
