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
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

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
    <p className="text-lg sm:text-xl text-neutral-400 mt-2 h-7">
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
    <div className="bg-neutral-950 text-neutral-100 min-h-screen font-sans leading-relaxed relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />

      {/* HERO */}
      <motion.section
        variants={sectionReveal}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6 }}
        className={`min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 md:gap-12 px-4 sm:px-6 ${container} relative`}
      >
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-emerald-400/10 blur-3xl rounded-full" />
        <div className="absolute top-1/3 -right-24 w-72 h-72 bg-blue-400/10 blur-3xl rounded-full" />

        <img
          src="/profile.png"
          alt="Profile"
          className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full object-cover border border-white/20 shadow-xl"
        />

        <div className="text-center md:text-left max-w-xl">
          <span className="inline-block mb-4 px-4 py-1 text-sm border rounded-full text-emerald-400 border-emerald-400/30">
            Open to Opportunities
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Durgesh Chaudhari
          </h1>
          <Typewriter
            roles={[
              "Backend Developer",
              "Full Stack Developer",
              "Software Engineer",
            ]}
          />

          <p className="text-neutral-300 mt-4">
            I design and build scalable backend systems that are reliable,
            performant, and production-ready.
          </p>

          <div className="flex justify-center md:justify-start gap-6 mt-6 text-xl text-neutral-400">
            <a
              href="https://github.com/durgeshh04"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/durgesh-chaudhari04/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://leetcode.com/u/Eagle_04/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <FaCode />
            </a>
          </div>

          <a
            href="/resume.pdf"
            download
            className="inline-block mt-6 border border-white/20 px-6 py-3 rounded hover:bg-white hover:text-black transition w-full sm:w-auto"
          >
            Download Resume
          </a>
        </div>
      </motion.section>

      {/* STAT STRIP */}
      <div className="border-y border-white/10 bg-neutral-900/40 py-6">
        <div
          className={`${container} grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center text-xs sm:text-sm text-neutral-300`}
        >
          <div>
            <strong className="text-white">2+</strong> Years Experience
          </div>
          <div>
            <strong className="text-white">10+</strong> APIs Built
          </div>
          <div>
            <strong className="text-white">Production</strong> Systems
          </div>
          <div>
            <strong className="text-white">Backend</strong> Specialist
          </div>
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

      {/* CAREER SNAPSHOT */}
      <Section title="Career Snapshot">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <Snapshot label="Role" value="Backend Engineer" />
          <Snapshot label="Focus" value="APIs, Databases, Systems" />
          <Snapshot label="Experience" value="2+ Years" />
          <Snapshot label="Availability" value="Open to Work" />
        </div>
      </Section>

      {/* CORE COMPETENCIES */}
      <Section title="Core Competencies">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[
            "API Design & Architecture",
            "System Scalability",
            "Database Optimization",
            "Caching Strategies",
            "Authentication Systems",
            "Performance Engineering",
          ].map((item) => (
            <div
              key={item}
              className="border border-white/10 bg-neutral-900/50 p-4 rounded-lg"
            >
              <p className="text-neutral-300">{item}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ENGINEERING PRINCIPLES */}
      <Section title="Engineering Principles">
        <ul className="space-y-2 text-neutral-300 list-disc list-inside max-w-3xl">
          <li>Write clean, maintainable, and scalable code</li>
          <li>Design systems for real-world usage</li>
          <li>Security-first mindset</li>
          <li>Performance always matters</li>
          <li>Build for long-term maintainability</li>
        </ul>
      </Section>

      <Section title="Why Hire Me">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {[
            "Production-level backend experience",
            "Scalable API design",
            "Performance optimization",
            "Clean architecture",
            "Database efficiency",
            "Real-world deployments",
          ].map((point) => (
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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <SkillGroup
            title="Languages"
            items={["JavaScript", "TypeScript", "Python", "C/C++"]}
          />
          <SkillGroup
            title="Backend"
            items={["Node.js", "NestJS", "Express", "LoopBack4"]}
          />
          <SkillGroup
            title="Databases"
            items={["PostgreSQL", "MongoDB", "Redis"]}
          />
          <SkillGroup
            title="Tools"
            items={["Docker", "Git", "Linux", "React"]}
          />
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
        <div className="space-y-10 sm:space-y-12 border-l-2 border-white/10 pl-8">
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
        <div className="border border-white/10 bg-neutral-900/40 p-4 sm:p-6 rounded max-w-3xl">
          <h3 className="font-semibold">
            Master of Computer Applications (MCA)
          </h3>
          <p className="text-neutral-400">
            Dr. D. Y. Patil School of MCA · 2022 – 2024
          </p>
          <p className="mt-2 text-neutral-300">
            Specialized in backend systems, databases, and software engineering.
          </p>
        </div>
      </Section>

      <Section title="Contact">
        <p className="text-neutral-400 mb-6 max-w-2xl">
          If you’re looking for a reliable backend developer, let’s connect.
        </p>
        <form
          ref={formRef}
          onSubmit={sendEmail}
          className="space-y-4 max-w-2xl w-full"
        >
          <input
            name="user_name"
            required
            className="w-full p-3 bg-neutral-900 border border-white/10 rounded focus:outline-none focus:ring-2 focus:ring-white/20"
            placeholder="Name"
          />
          <input
            name="user_email"
            required
            type="email"
            className="w-full p-3 bg-neutral-900 border border-white/10 rounded focus:outline-none focus:ring-2 focus:ring-white/20"
            placeholder="Email"
          />
          <textarea
            name="message"
            required
            className="w-full p-3 bg-neutral-900 border border-white/10 rounded focus:outline-none focus:ring-2 focus:ring-white/20"
            rows={5}
            placeholder="Message"
          />
          <button
            type="submit"
            className="border border-white/20 px-6 py-2 rounded hover:bg-white hover:text-black transition"
          >
            Send Message
          </button>
          {status === "success" && (
            <p className="text-emerald-400 mt-3">Message sent successfully.</p>
          )}
          {status === "error" && (
            <p className="text-red-400 mt-3">
              Failed to send message. Try again.
            </p>
          )}
        </form>
      </Section>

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
      className={`${container} py-16 sm:py-20 md:py-24`}
    >
      <div className="mb-10">
        <h2 className="text-3xl font-bold tracking-tight border-l-4 border-emerald-400/40 pl-4">
          {title}
        </h2>
        <div className="mt-4 h-px w-full bg-gradient-to-r from-emerald-400/40 via-white/10 to-transparent" />
      </div>
      <div className="bg-neutral-900/40 rounded-xl p-6 md:p-8 shadow-inner">
        {children}
      </div>
    </motion.section>
  );
}

function Snapshot({ label, value }) {
  return (
    <div className="border border-white/10 bg-neutral-900/60 p-4 rounded-lg text-center">
      <p className="text-xs text-neutral-400 uppercase tracking-wide">
        {label}
      </p>
      <p className="text-lg font-semibold mt-1">{value}</p>
    </div>
  );
}

function SkillGroup({ title, items }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="border border-white/10 bg-neutral-900/60 p-6 rounded-xl shadow-md hover:shadow-lg"
    >
      <h3 className="font-semibold mb-3 tracking-wide">{title}</h3>
      <ul className="space-y-1 text-neutral-300">
        {items.map((i) => (
          <li key={i}>• {i}</li>
        ))}
      </ul>
    </motion.div>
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
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="border border-white/10 bg-gradient-to-br from-neutral-900/70 to-neutral-800/40 p-6 rounded-xl shadow-md hover:shadow-xl"
    >
      <h3 className="font-semibold text-xl">{title}</h3>
      <p className="text-neutral-400 mt-2">{desc}</p>
      <div className="flex flex-wrap gap-2 mt-3 text-xs text-neutral-300">
        {tech.split(",").map((t) => (
          <span key={t} className="px-2 py-1 bg-white/5 rounded-full">
            {t.trim()}
          </span>
        ))}
      </div>
      <motion.a
        whileHover={{ x: 4 }}
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-4 hover:text-neutral-300 transition"
      >
        <FaGithub /> View Code
      </motion.a>
    </motion.div>
  );
}
