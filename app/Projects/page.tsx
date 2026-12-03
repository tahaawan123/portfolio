"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaArrowRight } from "react-icons/fa";

type Category = "AI Projects" | "Python Apps" | "Web Apps" | "Websites";

type Project = {
  title: string;
  description: string;
  imageSrc: string;
  liveLink: string;
  githubLink?: string;
  tags: string[];
  category: Category;
  gradient: string;
  featured?: boolean;
  highlights?: string[];
};

const projects: Project[] = [
  {
    title: "Physical AI & Humanoid Robotics Book",
    description:
      "An interactive book on Physical AI and humanoid robotics with a built-in RAG chatbot that answers questions directly from the book's content. Built spec-first with Claude Code.",
    imageSrc: "/humanoid-book.png",
    liveLink: "https://physical-ai-humanoid-robotic-book-six.vercel.app/",
    githubLink:
      "https://github.com/tahaawan123/Physical_AI_humanoid_robotic_book",
    tags: [
      "Python",
      "RAG Chatbot",
      "Gemini API",
      "Qdrant",
      "FastAPI",
      "Neon PostgreSQL",
    ],
    category: "AI Projects",
    gradient: "from-violet-500 to-blue-600",
    featured: true,
    highlights: [
      "Ask questions and get answers grounded in the book",
      "Vector search with Qdrant and a FastAPI backend",
      "Built with spec-driven development using Claude Code",
    ],
  },
  {
    title: "Weather Forecast App",
    description:
      "A live weather app that shows real-time conditions and forecasts for any city using a weather API.",
    imageSrc: "/weather-app.png",
    liveLink: "https://auspify-task-3-weather-forecast.vercel.app/",
    githubLink:
      "https://github.com/tahaawan123/auspify-task-3-weather-forecast.git",
    tags: ["HTML", "CSS", "JavaScript", "Weather API"],
    category: "Web Apps",
    gradient: "from-sky-500 to-teal-600",
  },
  {
    title: "Online Quiz Application",
    description:
      "An interactive quiz app with multiple-choice questions, instant feedback and a final score summary.",
    imageSrc: "/quiz-app.png",
    liveLink: "https://task-4-online-quiz-application-quiz.vercel.app/",
    githubLink:
      "https://github.com/tahaawan123/task-4-Online-Quiz-Application.git",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Web Apps",
    gradient: "from-fuchsia-500 to-purple-600",
  },
  {
    title: "Data Sweeper",
    description:
      "A Python app that cleans and prepares uploaded data files, saving time on manual spreadsheet work.",
    imageSrc: "/dataapp.png",
    liveLink:
      "https://file-cleaner-app-app-eeumlsknmcqjk2sbes2bn4.streamlit.app/",
    githubLink: "https://github.com/tahaawan123/file-cleaner-app-streamlit.git",
    tags: ["Python", "Streamlit", "Data Cleaning"],
    category: "Python Apps",
    gradient: "from-amber-500 to-red-600",
  },
  {
    title: "Secure Data App",
    description:
      "A Python app that encrypts and protects sensitive data, built with a simple, user-friendly interface.",
    imageSrc: "/securedata.png",
    liveLink:
      "https://securedataencryption-bx35srpo3kyb6rpvis2vx4.streamlit.app/",
    githubLink: "https://github.com/tahaawan123/secure_data_encryption.git",
    tags: ["Python", "Streamlit", "Encryption"],
    category: "Python Apps",
    gradient: "from-emerald-500 to-cyan-600",
  },
  {
    title: "Personal Library",
    description:
      "A Python app to manage your personal book collection, helping you add, organize and keep track of your books in one place.",
    imageSrc: "/library.png",
    liveLink:
      "https://personallibrarymanager-niufgytsppmw8a4bjx9qpy.streamlit.app/",
    githubLink: "https://github.com/tahaawan123/personal_library_manager.git",
    tags: ["Python", "Streamlit"],
    category: "Python Apps",
    gradient: "from-violet-500 to-blue-600",
  },
  {
    title: "Ecommerce Shopping Store",
    description:
      "A dynamic online store with product listings, a shopping cart and a smooth, mobile-friendly shopping experience.",
    imageSrc: "/EcommerceStore.png",
    liveLink: "https://dynamic-ecommerce-seven.vercel.app/",
    githubLink: "https://github.com/tahaawan123/Dynamic-Ecommerce.git",
    tags: ["Next.js", "Tailwind CSS"],
    category: "Web Apps",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "Comforty Furniture Store",
    description:
      "A furniture marketplace with data migration and API integration, showing products dynamically from a backend source.",
    imageSrc: "/furniture.png",
    liveLink: "https://taha-api-integration-and-data-migration.vercel.app/",
    githubLink: "https://github.com/tahaawan123/Hackathon-3.git",
    tags: ["Next.js", "API Integration", "Tailwind CSS"],
    category: "Websites",
    gradient: "from-rose-500 to-pink-600",
  },
  {
    title: "Pakistan Travel Places",
    description:
      "A travel guide website showcasing Pakistan's most beautiful destinations with attractive visuals and a responsive layout.",
    imageSrc: "/pakistanTravel.png",
    liveLink: "https://pakistan-travel-places.vercel.app/",
    githubLink: "https://github.com/tahaawan123/Pakistan-Travel-Places.git",
    tags: ["Html", "CSS"],
    category: "Websites",
    gradient: "from-emerald-500 to-cyan-600",
  },
  {
    title: "Fast Food Website",
    description:
      "A modern restaurant website with an appealing menu showcase, built to look great on every screen size.",
    imageSrc: "/FastFoodWeb.png",
    liveLink: "https://second-hackathon-liard.vercel.app/",
    githubLink: "https://github.com/tahaawan123/second-hackathon.git",
    tags: ["Next.js", "Tailwind CSS"],
    category: "Websites",
    gradient: "from-lime-500 to-green-600",
  },
  {
    title: "Gym Website",
    description:
      "A bold fitness website presenting programs, trainers and memberships with a clean, responsive design.",
    imageSrc: "/gympic.png",
    liveLink: "https://gym-website-flax-three.vercel.app/",
    githubLink: "https://github.com/tahaawan123/gym-website.git",
    tags: ["Next.js", "Tailwind CSS"],
    category: "Websites",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    title: "Dynamic Resume Builder",
    description:
      "A resume builder where users enter their details and instantly get a professionally formatted resume.",
    imageSrc: "/resume.png",
    liveLink: "https://hackathon-milestone.vercel.app/",
    githubLink: "https://github.com/tahaawan123/Hackathon-Milestone.git",
    tags: ["Next.js", "Tailwind CSS"],
    category: "Web Apps",
    gradient: "from-violet-500 to-blue-600",
  },
];

const filters = [
  "All",
  "AI Projects",
  "Python Apps",
  "Web Apps",
  "Websites",
] as const;
type Filter = (typeof filters)[number];

const ProjectCard = ({
  project,
  priority,
}: {
  project: Project;
  priority: boolean;
}) => {
  const featured = project.featured;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#111726]/80 sm:rounded-3xl ${
        featured
          ? "border-violet-500/40 hover:border-violet-500/70 hover:shadow-violet-500/10 dark:border-violet-400/40 lg:flex-row"
          : "border-slate-200 hover:border-cyan-500/50 hover:shadow-cyan-500/10 dark:border-white/10 dark:hover:border-cyan-400/50"
      }`}
    >
      {/* Image */}
      <Link
        href={project.liveLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} live demo`}
        className={`relative block aspect-video shrink-0 overflow-hidden ${
          featured ? "lg:aspect-auto lg:w-1/2" : ""
        }`}
      >
        <Image
          src={project.imageSrc}
          alt={`${project.title} preview`}
          fill
          priority={priority}
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 560px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition duration-500 group-hover:opacity-80" />
        <div
          className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 transition duration-500 group-hover:opacity-20`}
        />

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-slate-800 shadow backdrop-blur dark:bg-black/60 dark:text-white">
          {project.category}
        </span>
        {featured && (
          <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-3 py-1 text-[11px] font-semibold text-white shadow-lg">
            Built spec-first with Claude Code
          </span>
        )}
      </Link>

      {/* Content */}
      <div
        className={`flex flex-1 flex-col p-5 sm:p-6 ${
          featured ? "lg:justify-center lg:p-10" : ""
        }`}
      >
        <h3
          className={`mb-2 font-bold text-slate-900 transition-colors group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300 ${
            featured ? "text-xl sm:text-2xl lg:text-3xl" : "text-lg sm:text-xl"
          }`}
        >
          {project.title}
        </h3>

        <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          {project.description}
        </p>

        {featured && project.highlights && (
          <ul className="mb-5 space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600" />
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="mb-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3 lg:mt-0">
          <Link
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition hover:shadow-lg hover:shadow-cyan-500/30 sm:flex-none"
          >
            Live Demo <FaExternalLinkAlt className="text-xs" />
          </Link>

          {project.githubLink && (
            <Link
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/15 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300 sm:flex-none"
            >
              <FaGithub /> Code
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const [active, setActive] = useState<Filter>("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  const countFor = (filter: Filter) =>
    filter === "All"
      ? projects.length
      : projects.filter((p) => p.category === filter).length;

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-white px-4 pb-20 pt-28 text-slate-900 transition-colors duration-300 dark:bg-[#0b0f19] dark:text-white sm:px-6 sm:pt-32 lg:px-8 lg:pb-28"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-500 opacity-15 blur-[110px] dark:opacity-25 sm:h-[500px] sm:w-[500px] sm:blur-[170px] lg:h-[700px] lg:w-[700px] lg:blur-[200px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[240px] w-[240px] rounded-full bg-cyan-400 opacity-15 blur-[100px] dark:opacity-20 sm:h-[400px] sm:w-[400px] sm:blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-12"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-400 sm:text-sm">
            Portfolio
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base lg:text-lg">
            A selection of AI-powered applications and modern web projects I
            have built, from RAG chatbots to responsive websites.
          </p>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600" />
        </motion.div>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="mb-10 flex flex-wrap justify-center gap-2 sm:mb-12 sm:gap-3"
        >
          {filters.map((filter) => {
            const selected = active === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(filter)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  selected
                    ? "border-transparent bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-md shadow-violet-500/20"
                    : "border-slate-300 bg-white text-slate-700 hover:border-cyan-500 hover:text-cyan-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                }`}
              >
                {filter}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    selected
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400"
                  }`}
                >
                  {countFor(filter)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={
                  project.featured ? "sm:col-span-2 lg:col-span-3" : ""
                }
              >
                <ProjectCard project={project} priority={index < 3} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 p-8 text-center text-white shadow-xl shadow-violet-500/20 sm:mt-20 sm:p-12"
        >
          <h2 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">
            Want a project like this?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90 sm:text-base">
            Let&apos;s turn your idea into a fast, polished and intelligent
            product.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/Contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:scale-105 sm:text-base"
            >
              Start a Project <FaArrowRight className="text-xs" />
            </Link>
            <Link
              href="/Services"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:text-base"
            >
              View Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
