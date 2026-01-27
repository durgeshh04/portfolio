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
          github="https://github.com/durgeshh04/daily-thoughts-backend"
          image="/daily-thoughts.png"
        />

        <ProjectCard
          title="Cloud Kitchen Platform"
          desc="Home baker marketplace"
          tech={["Node.js", "PostgreSQL"]}
          github="https://github.com/durgeshh04/cloud-kitchen-home-bakers"
          image="/cloud-kitchen.png"
        />

        <ProjectCard
          title="Hotel Management System"
          desc="Hotel booking and management platform"
          tech={["Node.js", "Redis", "JWT", "Neon DB", "Prisma"]}
          github="https://github.com/durgeshh04/hotel-booking-system"
          image="/hotel-management.png"
        />

        <ProjectCard
          title="User Management Backend"
          desc="REST API with role-based access"
          tech={["Express", "MongoDB"]}
          github="https://github.com/durgeshh04/user-management-system-backend"
          image="/user-management.png"
        />
      </div>
    </Section>
  );
}
