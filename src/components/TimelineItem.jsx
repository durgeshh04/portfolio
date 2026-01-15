export default function TimelineItem({ title, subtitle, points }) {
  return (
    <div className="relative">
      <div className="absolute -left-[39px] top-1.5 w-3 h-3 bg-emerald-400 rounded-full" />
      <h3 className="font-semibold">{title}</h3>
      <p className="text-neutral-400">{subtitle}</p>
      <ul className="mt-2 list-disc list-inside text-neutral-300">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}
