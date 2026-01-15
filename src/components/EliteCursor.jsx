import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EliteCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [label, setLabel] = useState("");
  const [color, setColor] = useState("#ffffff");

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };

    const handleEnter = (e) => {
      setHovered(true);
      const lbl = e.target.getAttribute("data-cursor-label");
      if (lbl) setLabel(lbl);
    };

    const handleLeave = () => {
      setHovered(false);
      setLabel("");
    };

    const handleColor = (e) => {
      const c = e.target.getAttribute("data-cursor-color");
      if (c) setColor(c);
    };

    window.addEventListener("mousemove", move);

    document.querySelectorAll("a, button, [data-cursor-label]").forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    document.querySelectorAll("[data-cursor-color]").forEach((el) => {
      el.addEventListener("mouseenter", handleColor);
    });

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  if (
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return null;
  }

  return (
    <>
      {/* Glow Aura */}
      <motion.div
        className="fixed top-0 left-0 z-[9996] w-24 h-24 rounded-full blur-3xl pointer-events-none"
        style={{ background: color }}
        animate={{
          x: pos.x - 48,
          y: pos.y - 48,
          opacity: hidden ? 0 : 0.25,
        }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
      />

      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] w-10 h-10 rounded-full border pointer-events-none mix-blend-difference flex items-center justify-center"
        style={{ borderColor: color }}
        animate={{
          x: pos.x - 20,
          y: pos.y - 20,
          scale: hovered ? 1.6 : 1,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-[10px] text-white uppercase tracking-widest"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] w-2 h-2 rounded-full pointer-events-none mix-blend-difference"
        style={{ background: color }}
        animate={{
          x: pos.x - 4,
          y: pos.y - 4,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </>
  );
}
