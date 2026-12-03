"use client";
import { FaTerminal, FaClipboardList } from "react-icons/fa";
import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaPython,
  FaDatabase,
  FaPlug,
  FaRobot,
  FaBrain,
  FaMagic,
  FaCommentDots,
  FaGoogle,
  FaGitAlt,
  FaGithub,
  FaMobileAlt,
  FaSearch,
  FaTachometerAlt,
  FaLaptopCode,
  FaServer,
  FaTools,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiSanity,
  SiShadcnui,
  SiStreamlit,
  SiFramer,
  SiFastapi,
  SiPostgresql,
  SiOpenai,
  SiVercel,
} from "react-icons/si";

const categories = [
  {
    title: "Frontend Development",
    description: "Fast, responsive and accessible user interfaces.",
    icon: <FaLaptopCode />,
    gradient: "from-cyan-500 to-blue-600",
    skills: [
      { name: "HTML5", icon: <FaHtml5 />, color: "text-orange-500" },
      { name: "CSS3", icon: <FaCss3Alt />, color: "text-blue-500" },
      { name: "JavaScript", icon: <FaJsSquare />, color: "text-yellow-500" },
      { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-600 dark:text-blue-400" },
      { name: "React", icon: <FaReact />, color: "text-sky-500" },
      { name: "Next.js", icon: <SiNextdotjs />, color: "text-slate-900 dark:text-white" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-teal-500 dark:text-teal-400" },
      { name: "shadcn/ui", icon: <SiShadcnui />, color: "text-slate-900 dark:text-white" },
      { name: "Framer Motion", icon: <SiFramer />, color: "text-fuchsia-500" },
    ],
  },
  {
    title: "Backend & Databases",
    description: "Python & Node.js apps, APIs, data and content management.",
    icon: <FaServer />,
    gradient: "from-emerald-500 to-cyan-600",
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, color: "text-green-600 dark:text-green-500" },
      { name: "Python", icon: <FaPython />, color: "text-yellow-500" },
      { name: "FastAPI", icon: <SiFastapi />, color: "text-teal-600 dark:text-teal-400" },
      { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-sky-700 dark:text-sky-400" },
      { name: "REST APIs", icon: <FaPlug />, color: "text-slate-500 dark:text-slate-400" },
      { name: "Sanity CMS", icon: <SiSanity />, color: "text-red-500" },
      { name: "Streamlit", icon: <SiStreamlit />, color: "text-rose-500" },
    ],
  },
  {
    title: "AI & Agents",
    description: "Built with Python: chatbots, RAG systems and autonomous agents.",
    icon: <FaRobot />,
    gradient: "from-fuchsia-500 to-violet-600",
    highlight: true,
    skills: [
      { name: "Agentic AI", icon: <FaBrain />, color: "text-violet-500" },
      { name: "RAG Chatbots", icon: <FaDatabase />, color: "text-cyan-600 dark:text-cyan-400" },
      { name: "Chainlit", icon: <FaCommentDots />, color: "text-orange-500" },
      { name: "Gemini API", icon: <FaGoogle />, color: "text-blue-500" },
      { name: "OpenAI API", icon: <SiOpenai />, color: "text-slate-900 dark:text-white" },
      { name: "Prompt Engineering", icon: <FaMagic />, color: "text-fuchsia-500" },
      { name: "Qdrant", icon: <FaDatabase />, color: "text-rose-500" },
    ],
  },
  {
    title: "Tools & Workflow",
    description: "Clean workflows, deployment and performance.",
    icon: <FaTools />,
    gradient: "from-amber-500 to-orange-600",
    skills: [
      { name: "Git", icon: <FaGitAlt />, color: "text-orange-600" },
      { name: "GitHub", icon: <FaGithub />, color: "text-slate-900 dark:text-white" },
      { name: "Vercel", icon: <SiVercel />, color: "text-slate-900 dark:text-white" },
      { name: "Responsive Design", icon: <FaMobileAlt />, color: "text-cyan-500" },
      { name: "SEO", icon: <FaSearch />, color: "text-green-600 dark:text-green-500" },
      { name: "Performance", icon: <FaTachometerAlt />, color: "text-amber-500" },
      { name: "Claude Code", icon: <FaTerminal />, color: "text-orange-500" },
      { name: "Spec-Driven Development", icon: <FaClipboardList />, color: "text-cyan-600 dark:text-cyan-400" },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-white px-4 py-20 text-slate-900 transition-colors duration-300 dark:bg-[#0b0f19] dark:text-white sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute right-0 top-10 h-[240px] w-[240px] rounded-full bg-violet-500 opacity-15 blur-[100px] dark:opacity-20 sm:h-[380px] sm:w-[380px] sm:blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[220px] w-[220px] rounded-full bg-cyan-400 opacity-15 blur-[100px] sm:h-[340px] sm:w-[340px] sm:blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-400 sm:text-sm">
            Skills
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Tech Stack &{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base lg:text-lg">
            The tools and technologies I use to build modern web applications
            and intelligent AI solutions.
          </p>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600" />
        </motion.div>

        {/* Category cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (index % 2) * 0.1 }}
              className="h-full"
            >
              <div
                className={`group h-full rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#111726]/80 sm:p-7 ${
                  category.highlight
                    ? "border-violet-500/40 hover:border-violet-500/70 hover:shadow-violet-500/10 dark:border-violet-400/40"
                    : "border-slate-200 hover:border-cyan-500/50 hover:shadow-cyan-500/10 dark:border-white/10 dark:hover:border-cyan-400/50"
                }`}
              >
                {/* Card header */}
                <div className="mb-6 flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${category.gradient} text-xl text-white shadow-lg`}
                  >
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skill chips */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-cyan-500/50 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:bg-white/10"
                    >
                      <span className={`shrink-0 text-xl ${skill.color}`}>
                        {skill.icon}
                      </span>
                      <span className="truncate">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;