import Section from "../components/Section";

export default function Principles() {
  return (
    <Section title="Engineering Principles">
      <ul className="space-y-2 text-neutral-300 list-disc list-inside max-w-3xl">
        <li>Write clean, maintainable, and scalable code</li>
        <li>Design systems for real-world usage</li>
        <li>Security-first mindset</li>
        <li>Performance always matters</li>
        <li>Build for long-term maintainability</li>
      </ul>
    </Section>
  );
}
