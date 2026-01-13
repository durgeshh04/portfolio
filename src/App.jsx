// =====================================================
// FORMAL + IMPRESSIVE PORTFOLIO — FINAL POLISH (JAVASCRIPT VERSION)
// EmailJS integrated + Visual Density & Richness added
// =====================================================

import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaCode, FaCheckCircle } from "react-icons/fa";

const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const container = "max-w-6xl mx-auto px-6 md:px-10";

function Typewriter({ roles }) {
  const [index, setIndex] = React.useState(0);
  const [text, setText] = React.useState("");
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const current = roles[index % roles.length];
    const speed = isDeleting ? 50 : 120;

    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? current.substring(0, prev.length - 1)
          : current.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === current) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setIndex((prev) => prev + 1);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index, roles]);

  return (
    <p className="text-xl text-neutral-400 mt-2 h-7">
      {text}
      <span className="animate-pulse">|</span>
    </p>
  );
}

export default function App() {
  const formRef = useRef(null);
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();

    if (!formRef.current) return;

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formRef.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          setStatus("success");
          formRef.current.reset();
        },
        () => {
          setStatus("error");
        }
      );
  };

  return (
    <div className="bg-neutral-950 text-neutral-100 min-h-screen font-sans leading-relaxed">
      {/* HERO */}
      <motion.section
        variants={sectionReveal}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6 }}
        className={`min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 ${container}`}
      >
        <img
          src="/profile.png"
          alt="Profile"
          className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border border-white/20 shadow-xl"
        />

        <div className="text-center md:text-left max-w-xl">
          <span className="inline-block mb-4 px-4 py-1 text-sm border rounded-full text-emerald-400 border-emerald-400/30">
            Open to Opportunities
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Durgesh Chaudhari
          </h1>
          <Typewriter roles={["Backend Developer","Full Stack Developer","Software Engineer"]} />
          <p className="text-neutral-300 mt-4">
            I design and build scalable backend systems that are reliable,
            performant, and production-ready.
          </p>

          <div className="flex justify-center md:justify-start gap-6 mt-6 text-xl text-neutral-400">
            <a href="https://github.com/durgeshh04" target="_blank" rel="noopener noreferrer" className="hover:text-white transition"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/durgesh-chaudhari04/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition"><FaLinkedin /></a>
            <a href="https://leetcode.com/u/Eagle_04/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition"><FaCode /></a>
          </div>

          <a
            href="/resume.pdf"
            download
            className="inline-block mt-6 border border-white/20 px-6 py-2 rounded hover:bg-white hover:text-black transition"
          >
            Download Resume
          </a>
        </div>
      </motion.section>

      {/* STAT STRIP */}
      <div className="border-y border-white/10 bg-neutral-900/40 py-6">
        <div className={`${container} grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-sm text-neutral-400`}>
          <div><strong className="text-white">2+</strong> Years Experience</div>
          <div><strong className="text-white">10+</strong> APIs Built</div>
          <div><strong className="text-white">Production</strong> Systems</div>
          <div><strong className="text-white">Backend</strong> Specialist</div>
        </div>
      </div>

      <Section title="Professional Summary">
        <p className="max-w-3xl text-neutral-300">
          Backend Developer with hands-on experience in building scalable APIs,
          optimizing system performance, and designing production-grade
          architectures. Strong background in Node.js ecosystems, database
          optimization, caching strategies, and real-world deployments.
        </p>
      </Section>

      <Section title="Why Hire Me">
        <div className="grid md:grid-cols-2 gap-6">
          {["Production-level backend experience","Scalable API design","Performance optimization","Clean architecture","Database efficiency","Real-world deployments"].map((point) => (
            <div
              key={point}
              className="flex items-start gap-3 border border-white/10 bg-neutral-900/40 p-5 rounded"
            >
              <FaCheckCircle className="text-emerald-400 mt-1" />
              <p className="text-neutral-300">{point}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Technical Skills">
        <div className="grid md:grid-cols-4 gap-6">
          <SkillGroup title="Languages" items={["JavaScript", "TypeScript", "Python", "C/C++"]} />
          <SkillGroup title="Backend" items={["Node.js", "NestJS", "Express", "LoopBack4"]} />
          <SkillGroup title="Databases" items={["PostgreSQL", "MongoDB", "Redis"]} />
          <SkillGroup title="Tools" items={["Docker", "Git", "Linux", "React"]} />
        </div>
      </Section>

      <Section title="How I Build Systems">
        <ul className="space-y-3 list-disc list-inside text-neutral-300 max-w-3xl">
          <li>Design APIs with scalability and maintainability in mind.</li>
          <li>Apply caching strategies (Redis) to reduce latency.</li>
          <li>Optimize database queries and indexes.</li>
          <li>Follow clean architecture principles.</li>
          <li>Implement proper error handling and logging.</li>
          <li>Focus on security and performance from day one.</li>
        </ul>
      </Section>

      <Section title="Experience">
        <div className="space-y-10 border-l border-white/10 pl-6">
          <TimelineItem
            title="Backend Developer"
            subtitle="The Return Journey · 2025–Present"
            points={[
              "Built scalable B2B/B2C platforms",
              "High-performance APIs",
              "Redis caching",
              "Optimized DB queries",
            ]}
          />
          <TimelineItem
            title="Software Intern"
            subtitle="AVNS Technosoft · 2024"
            points={[
              "Backend modules",
              "REST APIs",
              "Git workflows",
              "Real-world debugging",
            ]}
          />
        </div>
      </Section>

      <Section title="Projects">
        <div className="grid md:grid-cols-2 gap-6">
          <ProjectCard
            title="Daily Thoughts"
            desc="Real-time social platform"
            tech="Node.js, MongoDB, Socket.io"
            link="https://github.com/durgeshh04/daily-thoughts-backend"
          />
          <ProjectCard
            title="Cloud Kitchen"
            desc="Home baker marketplace"
            tech="Node.js, PostgreSQL"
            link="https://github.com/durgeshh04/cloud-kitchen-home-bakers"
          />
        </div>
      </Section>

      <Section title="Education">
        <div className="border border-white/10 bg-neutral-900/40 p-6 rounded max-w-3xl">
          <h3 className="font-semibold">Master of Computer Applications (MCA)</h3>
          <p className="text-neutral-400">Dr. D. Y. Patil School of MCA · 2022 – 2024</p>
          <p className="mt-2 text-neutral-300">
            Specialized in backend systems, databases, and software engineering.
          </p>
        </div>
      </Section>

      <Section title="Contact">
        <p className="text-neutral-400 mb-6 max-w-2xl">
          If you’re looking for a reliable backend developer, let’s connect.
        </p>
        <form ref={formRef} onSubmit={sendEmail} className="space-y-4 max-w-2xl">
          <input name="user_name" required className="w-full p-3 bg-neutral-900 border border-white/10 rounded focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="Name" />
          <input name="user_email" required type="email" className="w-full p-3 bg-neutral-900 border border-white/10 rounded focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="Email" />
          <textarea name="message" required className="w-full p-3 bg-neutral-900 border border-white/10 rounded focus:outline-none focus:ring-2 focus:ring-white/20" rows={5} placeholder="Message" />
          <button type="submit" className="border border-white/20 px-6 py-2 rounded hover:bg-white hover:text-black transition">
            Send Message
          </button>
          {status === "success" && <p className="text-emerald-400 mt-3">Message sent successfully.</p>}
          {status === "error" && <p className="text-red-400 mt-3">Failed to send message. Try again.</p>}
        </form>
      </Section>

      <footer className="border-t border-white/10 py-10 text-center text-neutral-400">
        <p>Email: durgeshchaudhari199@gmail.com | Phone: 8554070012</p>
        <div className="flex justify-center gap-6 mt-4">
          <a href="https://github.com/durgeshh04" className="hover:text-white transition">GitHub</a>
          <a href="https://www.linkedin.com/in/durgesh-chaudhari04/" className="hover:text-white transition">LinkedIn</a>
          <a href="https://leetcode.com/u/Eagle_04/" className="hover:text-white transition">LeetCode</a>
        </div>
      </footer>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <motion.section
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${container} py-24`}
    >
      <h2 className="text-3xl font-bold mb-8 tracking-tight border-l-4 border-emerald-400/40 pl-4">
        {title}
      </h2>
      {children}
    </motion.section>
  );
}

function SkillGroup({ title, items }) {
  return (
    <div className="border border-white/10 bg-neutral-900/40 p-5 rounded">
      <h3 className="font-semibold mb-3">{title}</h3>
      <ul className="space-y-1 text-neutral-300">
        {items.map((i) => (
          <li key={i}>• {i}</li>
        ))}
      </ul>
    </div>
  );
}

function TimelineItem({ title, subtitle, points }) {
  return (
    <div className="relative">
      <div className="absolute -left-[30px] top-1.5 w-3 h-3 bg-emerald-400 rounded-full" />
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

function ProjectCard({ title, desc, tech, link }) {
  return (
    <div className="border border-white/10 bg-neutral-900/40 p-6 rounded hover:border-white/20 transition">
      <h3 className="font-semibold text-xl">{title}</h3>
      <p className="text-neutral-400 mt-2">{desc}</p>
      <p className="text-neutral-500 mt-2 text-sm">Tech: {tech}</p>
      <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 hover:text-neutral-300 transition">
        <FaGithub /> View Code
      </a>
    </div>
  );
}
