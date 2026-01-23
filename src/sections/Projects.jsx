import Section from "../components/Section";
import ProjectCard from "../components/ProjectCard";

// Pending work need to change the project names, images, and links
export default function Projects() {
  return (
    <Section title="Projects">
      <div className="grid md:grid-cols-2 gap-6">
        <ProjectCard
          title="Daily Thoughts"
          desc="Real-time social media platform"
          tech={["Node.js", "MongoDB", "Socket.io"]}
          github="https://github.com/..."
          demo="https://your-demo-url"
          image="/projects/daily-thoughts.png"
        />

        <ProjectCard
          title="Cloud Kitchen Platform"
          desc="Home baker marketplace"
          tech={["Node.js", "PostgreSQL"]}
          github="https://github.com/..."
          demo="https://your-demo-url"
          image="/projects/cloud-kitchen.png"
        />

        <ProjectCard
          title="API Gateway System"
          desc="Scalable API gateway with auth & caching"
          tech={["Node.js", "Redis", "JWT"]}
          github="https://github.com/..."
          demo="https://api-docs-url"
          image="/projects/api-gateway.png"
        />

        <ProjectCard
          title="Task Management Backend"
          desc="REST API with role-based access"
          tech={["Express", "PostgreSQL"]}
          github="https://github.com/..."
          demo="https://swagger-url"
          image="/projects/task-manager.png"
        />
      </div>
    </Section>
  );
}
