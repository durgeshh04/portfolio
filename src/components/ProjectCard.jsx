export default function ProjectCard({
  title,
  desc,
  tech,
  github,
  demo,
  image,
}) {
  return (
    <div className="border border-white/10 bg-neutral-900/60 rounded-xl overflow-hidden">
      <img src={image} alt={title} className="w-full h-48 object-cover" />

      <div className="p-5">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-neutral-400 mt-2">{desc}</p>

        <div className="flex flex-wrap gap-2 mt-3 text-xs text-neutral-300">
          {tech.map((t) => (
            <span key={t} className="px-2 py-1 bg-white/5 rounded-full">
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-4 mt-4 text-sm">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            GitHub
          </a>
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}
