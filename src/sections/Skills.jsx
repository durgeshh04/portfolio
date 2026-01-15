import Section from "../components/Section";
import SkillGroup from "../components/SkillGroup";

export default function Skills() {
  return (
    <Section title="Technical Skills">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <SkillGroup
          title="Languages"
          items={["JavaScript", "TypeScript", "Python", "C/C++"]}
        />
        <SkillGroup
          title="Backend"
          items={["Node.js", "NestJS", "Express", "LoopBack4"]}
        />
        <SkillGroup
          title="Databases"
          items={["PostgreSQL", "MongoDB", "Redis"]}
        />
        <SkillGroup title="Tools" items={["Docker", "Git", "Linux", "React"]} />
      </div>
    </Section>
  );
}
