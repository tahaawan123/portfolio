"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaFileDownload,
  FaPython,
  FaReact,
  FaArrowRight,
  FaRobot,
  FaCode,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiOpenai,
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
} from "react-icons/si";

const roles = [
  "Web & Agentic AI Developer",
  "Python AI Agent Developer",
  "AI Chatbot Builder",
  "Automation Engineer",
];

const techStack = [
  { label: "Next.js", icon: <SiNextdotjs /> },
  { label: "React", icon: <FaReact /> },
  { label: "TypeScript", icon: <SiTypescript /> },
  { label: "Tailwind", icon: <SiTailwindcss /> },
  { label: "Python", icon: <FaPython /> },
  { label: "AI Agents", icon: <SiOpenai /> },
  { label: "PostgreSQL", icon: <SiPostgresql /> },
];

const stats = [
  { value: "15+", label: "Projects Built" },
  { value: "3+", label: "Years Coding" },
  { value: "Remote", label: "Freelance & Jobs" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setRoleIndex((i) => (i + 1) % roles.length),
      2500
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-white pb-16 pt-28 text-slate-900 transition-colors duration-300 dark:bg-[#0b0f19] dark:text-white sm:pt-32"
    >
      {/* Background: grid + glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a0d_1px,transparent_1px),linear-gradient(to_bottom,#0f172a0d_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] dark:bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)]" />
        <div className="absolute -top-20 left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-violet-500 opacity-20 blur-[100px] dark:opacity-25 sm:h-[420px] sm:w-[420px] sm:blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-[240px] w-[240px] rounded-full bg-cyan-400 opacity-20 blur-[100px] sm:h-[380px] sm:w-[380px] sm:blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col-reverse items-center gap-12 px-4 sm:px-6 lg:flex-row lg:justify-between lg:gap-16 lg:px-8">
        {/* ============ Left: Content ============ */}
        <div className="max-w-2xl text-center lg:text-left">
          <motion.span
            {...fadeUp(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 sm:text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for freelance & full-time roles
          </motion.span>

          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 bg-clip-text text-transparent">
              Muhammad Taha
            </span>
          </motion.h1>

          {/* Rotating role */}
          <motion.div
            {...fadeUp(0.2)}
            className="mx-auto mt-3 h-9 overflow-hidden sm:h-10 lg:mx-0"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="block text-xl font-semibold text-slate-700 dark:text-slate-300 sm:text-2xl lg:text-3xl"
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            {...fadeUp(0.3)}
            className="mt-6 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            I build modern websites and intelligent AI agents. With Next.js I create
            fast, SEO-friendly web apps, and with Python I develop AI agents, RAG
            chatbots and automation apps that help businesses save time, engage
            customers and grow.
          </motion.p>

          {/* Primary actions */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start"
          >
            <Link
              href="/Contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:scale-105 hover:shadow-cyan-500/30 sm:text-base"
            >
              Hire Me <FaArrowRight className="text-xs" />
            </Link>
            <Link
              href="/Projects"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300 sm:text-base"
            >
              View Projects
            </Link>
          </motion.div>

          {/* Secondary: CV + socials */}
          <motion.div
            {...fadeUp(0.5)}
            className="mt-5 flex items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="/Cv/Taha-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
            >
              <FaFileDownload /> Download CV
            </a>
            <span className="h-5 w-px bg-slate-300 dark:bg-white/15" />
            <a
              href="https://github.com/tahaawan123"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <FaGithub className="text-lg" />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-taha-4735912b6/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <FaLinkedin className="text-lg" />
            </a>
          </motion.div>

          {/* Tech stack */}
          <motion.div {...fadeUp(0.6)} className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-500">
              Tech I work with
            </p>
            <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {techStack.map((tech) => (
                <span
                  key={tech.label}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300 sm:text-sm"
                >
                  <span className="text-cyan-600 dark:text-cyan-400">
                    {tech.icon}
                  </span>
                  {tech.label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            {...fadeUp(0.7)}
            className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-white/10 lg:mx-0"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <div className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ============ Right: Photo ============ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative shrink-0"
        >
          <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 opacity-30 blur-2xl" />

          <div className="relative h-60 w-60 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 p-1 shadow-2xl sm:h-72 sm:w-72 lg:h-96 lg:w-96">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-white dark:bg-[#0b0f19]">
              <Image
                src="/img.jpg"
                alt="Muhammad Taha, Web & Agentic AI Developer"
                fill
                priority
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 288px, 384px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Floating badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 top-6 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur dark:border-white/10 dark:bg-[#111726]/90 dark:text-white sm:-right-6 sm:text-sm"
          >
            <FaRobot className="text-violet-500" /> Agentic AI
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-2 bottom-8 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur dark:border-white/10 dark:bg-[#111726]/90 dark:text-white sm:-left-6 sm:text-sm"
          >
            <FaCode className="text-cyan-500" /> Web Development
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;