import React, { useState, useEffect } from "react";

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function Typewriter({ roles }) {
  const [queue, setQueue] = useState(shuffle(roles));
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!queue.length) return;

    const current = queue[index % queue.length];
    const speed = isDeleting ? 50 : 120;

    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? current.substring(0, prev.length - 1)
          : current.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === current) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        const next = index + 1;
        if (next >= queue.length) {
          setQueue(shuffle(roles));
          setIndex(0);
        } else {
          setIndex(next);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index, queue, roles]);

  return (
    <p
      className="text-lg sm:text-xl text-neutral-400 mt-2 h-7"
      aria-live="polite"
    >
      {text}
      <span className="animate-pulse">|</span>
    </p>
  );
}
