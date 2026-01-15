export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-14 text-center text-neutral-400 bg-neutral-900/40">
      <p>Email: durgeshchaudhari199@gmail.com | Phone: 8554070012</p>
      <div className="flex justify-center gap-6 mt-4">
        <a
          href="https://github.com/durgeshh04"
          className="hover:text-white transition"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/durgesh-chaudhari04/"
          className="hover:text-white transition"
        >
          LinkedIn
        </a>
        <a
          href="https://leetcode.com/u/Eagle_04/"
          className="hover:text-white transition"
        >
          LeetCode
        </a>
      </div>
    </footer>
  );
}
