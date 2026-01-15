import Section from "../components/Section";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <Section title="Projects">
      <div className="grid md:grid-cols-2 gap-6">
        <ProjectCard
          title="Daily Thoughts"
          desc="Real-time social platform"
          tech="Node.js, PostgreSQL, Socket.io, NestJS, Redis"
          link="https://github.com/durgeshh04/daily-thoughts-backend"
        />

        <ProjectCard
          title="Cloud Kitchen"
          desc="Home baker marketplace"
          tech="PHP, MySQL, Bootstrap, JS"
          link="https://github.com/durgeshh04/cloud-kitchen-home-bakers"
        />
      </div>
    </Section>
  );
}
