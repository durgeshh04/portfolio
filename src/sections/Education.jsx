import Section from "../components/Section";

export default function Education() {
  return (
    <Section title="Education">
      <div className="border border-white/10 bg-neutral-900/40 p-4 sm:p-6 rounded max-w-3xl">
        <h3 className="font-semibold">Master of Computer Applications (MCA)</h3>
        <p className="text-neutral-400">
          Dr. D. Y. Patil School of MCA · 2022 – 2024
        </p>
        <p className="mt-2 text-neutral-300">
          Specialized in Operating systems, databases, and software engineering.
        </p>
      </div>

      <div className="mt-3 border border-white/10 bg-neutral-900/40 p-4 sm:p-6 rounded max-w-3xl">
        <h3 className="font-semibold">Bachelor of Science (IT)</h3>
        <p className="text-neutral-400">
          Z.B Patil College Of Science · 2022 – 2024
        </p>
        <p className="mt-2 text-neutral-300">
          Specialized in Information Technology, and Computer Network.
        </p>
      </div>
    </Section>
  );
}
