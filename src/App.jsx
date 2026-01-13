import React from "react";

import { motion } from "framer-motion";

import { FaGithub, FaLinkedin, FaCode, FaCheckCircle } from "react-icons/fa";

const sectionReveal = {
  hidden: { opacity: 0, y: 16 },

  visible: { opacity: 1, y: 0 },
};

const containerStyle = "max-w-5xl mx-auto px-6 md:px-8";

const sectionStyle = "py-24";

export default function App() {
  return (
    <div className="bg-black text-white font-sans min-h-screen leading-relaxed">
      {/* HERO */}

      <motion.section
        variants={sectionReveal}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6 }}
        className={`${sectionStyle} min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 ${containerStyle}`}
      >
        <img
          src="/profile.png"
          alt="Profile"
          className="w-56 h-56 rounded-full object-cover object-[50%_20%] border border-white/20"
        />

        <div className="text-center md:text-left max-w-xl">
          <span className="inline-block mb-4 px-4 py-1 text-sm border rounded-full text-green-400 border-green-400/30">
            Open to Opportunities
          </span>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Durgesh Chaudhari
          </h1>

          <p className="text-xl text-gray-400 mt-2">Backend Developer</p>

          <p className="text-gray-300 mt-4">
            I design and build scalable backend systems that are reliable,
            performant, and production-ready.
          </p>

          <div className="flex justify-center md:justify-start gap-5 mt-6 text-xl text-gray-300">
            <a
              href="https://github.com/durgeshh04"
              target="_blank"
              className="hover:text-white transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/durgesh-chaudhari04/"
              target="_blank"
              className="hover:text-white transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://leetcode.com/u/Eagle_04/"
              target="_blank"
              className="hover:text-white transition"
            >
              <FaCode />
            </a>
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

      {/* PROFESSIONAL SUMMARY */}

      <Section title="Professional Summary">
        <p className="text-gray-300 max-w-3xl">
          Backend Developer with hands-on experience in building scalable APIs,
          optimizing system performance, and designing production-grade
          architectures. Strong background in Node.js ecosystems, database
          optimization, caching strategies, and real-world deployments. Focused
          on writing maintainable, secure, and efficient code.
        </p>
      </Section>

      {/* WHY HIRE ME */}

      <Section title="Why Hire Me">
        <div className="grid md:grid-cols-2 gap-6">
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
              className="flex items-start gap-3 border border-white/10 p-5 rounded"
            >
              <FaCheckCircle className="text-green-400 mt-1" />

              <p className="text-gray-300">{point}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TECHNICAL SKILLS */}

      <Section title="Technical Skills">
        <div className="grid md:grid-cols-4 gap-6">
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

      {/* HOW I BUILD SYSTEMS */}

      <Section title="How I Build Systems">
        <ul className="space-y-3 text-gray-300 list-disc list-inside max-w-3xl">
          <li>Design APIs with scalability and maintainability in mind.</li>

          <li>Apply caching strategies (Redis) to reduce latency.</li>

          <li>Optimize database queries and indexes.</li>

          <li>Follow clean architecture principles.</li>

          <li>Implement proper error handling and logging.</li>

          <li>Focus on security and performance from day one.</li>
        </ul>
      </Section>

      {/* EXPERIENCE */}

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

      {/* PROJECTS */}

      <Section title="Projects">
        <div className="grid md:grid-cols-2 gap-6">
          <ProjectCard
            value="https://github.com/durgeshh04/daily-thoughts-backend"
            title="Daily Thoughts"
            desc="Real-time social platform"
            tech="Node.js, MongoDB, Socket.io"
          />

          <ProjectCard
            value="https://github.com/durgeshh04/cloud-kitchen-home-bakers"
            title="Cloud Kitchen"
            desc="Home baker marketplace"
            tech="Node.js, PostgreSQL"
          />
        </div>
      </Section>

      {/* EDUCATION */}

      <Section title="Education">
        <div className="border border-white/10 p-6 rounded max-w-3xl">
          <h3 className="font-semibold">
            Master of Computer Applications (MCA)
          </h3>

          <p className="text-gray-400">
            Dr. D. Y. Patil School of MCA · 2022 – 2024
          </p>

          <p className="mt-2 text-gray-300">
            Specialized in backend systems, databases, and software engineering.
          </p>
        </div>
      </Section>

      {/* CONTACT */}

      <Section title="Contact">
        <p className="text-gray-400 mb-6 max-w-2xl">
          If you’re looking for a reliable backend developer, let’s connect.
        </p>

        <form className="space-y-4 max-w-2xl">
          <input
            className="w-full p-3 bg-black border border-white/10 rounded focus:outline-none focus:ring-2 focus:ring-white/20 transition"
            placeholder="Name"
          />

          <input
            className="w-full p-3 bg-black border border-white/10 rounded focus:outline-none focus:ring-2 focus:ring-white/20 transition"
            placeholder="Email"
          />

          <textarea
            className="w-full p-3 bg-black border border-white/10 rounded focus:outline-none focus:ring-2 focus:ring-white/20 transition"
            rows="5"
            placeholder="Message"
          />

          <button className="border border-white/20 px-6 py-2 rounded hover:bg-white hover:text-black transition">
            Send Message
          </button>
        </form>
      </Section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 py-10 text-center text-gray-400">
        <p>Email: durgeshchaudhari199@gmail.com | Phone: 8554070012</p>

        <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="hover:text-white transition">
            GitHub
          </a>

          <a href="#" className="hover:text-white transition">
            LinkedIn
          </a>

          <a href="#" className="hover:text-white transition">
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
      className={`${sectionStyle} ${containerStyle}`}
    >
      <h2 className="text-3xl font-bold mb-8 tracking-tight">{title}</h2>

      {children}
    </motion.section>
  );
}

function SkillGroup({ title, items }) {
  return (
    <div className="border border-white/10 p-5 rounded">
      <h3 className="font-semibold mb-3">{title}</h3>

      <ul className="space-y-1 text-gray-300">
        {items.map((i) => (
          <li key={i}>• {i}</li>
        ))}
      </ul>
    </div>
  );
}

function TimelineItem({ title, subtitle, points }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>

      <p className="text-gray-400">{subtitle}</p>

      <ul className="mt-2 list-disc list-inside text-gray-300">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ title, desc, tech, value }) {
  return (
    <div className="border border-white/10 p-6 rounded">
      <h3 className="font-semibold text-xl">{title}</h3>

      <p className="text-gray-400 mt-2">{desc}</p>

      <p className="text-gray-500 mt-2 text-sm">Tech: {tech}</p>

      <a
        href={value}
        target="_blank"
        className="inline-flex items-center gap-2 mt-4 hover:text-gray-300 transition"
      >
        {" "}
        <FaGithub /> View Code
      </a>
    </div>
  );
}
