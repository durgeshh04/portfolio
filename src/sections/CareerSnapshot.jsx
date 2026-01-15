import Section from "../components/Section";
import Snapshot from "../components/Snapshot";

export default function CareerSnapshot() {
  return (
    <Section title="Career Snapshot">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Snapshot label="Role" value="Backend Engineer" />
        <Snapshot label="Focus" value="APIs, Databases, Systems" />
        <Snapshot label="Experience" value="2+ Years" />
        <Snapshot label="Availability" value="Open to Work" />
      </div>
    </Section>
  );
}
