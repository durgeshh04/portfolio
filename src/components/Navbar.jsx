import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const sections = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observers = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        {
          rootMargin: "-40% 0px -50% 0px",
        },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/50 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand */}
        <a href="#home" className="font-mono font-semibold text-lg">
          &lt;<span className="text-emerald-400">DC</span> /&gt;
        </a>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setActive(id)}
              className={`relative transition ${
                active === id
                  ? "text-emerald-400"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              {label}

              {/* Active underline */}
              {active === id && (
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-emerald-400 rounded-full" />
              )}
            </a>
          ))}
        </div>

        {/* Resume CTA */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download
          className="border border-white/20 px-4 py-2 rounded-md text-sm hover:bg-white hover:text-black transition"
        >
          Resume
        </a>
      </div>
    </motion.nav>
  );
}
