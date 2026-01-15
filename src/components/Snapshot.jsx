export default function Snapshot({ label, value }) {
  return (
    <div className="border border-white/10 bg-neutral-900/60 p-4 rounded-lg text-center">
      <p className="text-xs text-neutral-400 uppercase tracking-wide">
        {label}
      </p>
      <p className="text-lg font-semibold mt-1">{value}</p>
    </div>
  );
}
