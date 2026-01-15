import Section from "../components/Section";
import TimelineItem from "../components/TimelineItem";

export default function Experience() {
  return (
    <Section title="Experience">
      <div className="space-y-10 sm:space-y-12 border-l-2 border-white/10 pl-8">
        <TimelineItem
          title="Backend Developer"
          subtitle="The Return Journey · 2025–Present"
          points={[
            "Built scalable B2B/B2C platforms",
            "High-performance APIs",
            "Redis caching",
            "Optimized DB queries",
          ]}
        />

        <TimelineItem
          title="Software Intern"
          subtitle="AVNS Technosoft · 2024"
          points={[
            "Backend modules",
            "REST APIs",
            "Git workflows",
            "Real-world debugging",
          ]}
        />
      </div>
    </Section>
  );
}
