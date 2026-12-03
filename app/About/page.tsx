"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaCode,
  FaRobot,
  FaBrain,
  FaGraduationCap,
  FaBullseye,
  FaLightbulb,
  FaComments,
  FaSyncAlt,
  FaFileDownload,
  FaArrowRight,
} from "react-icons/fa";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

const cardClass =
  "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-white/10 dark:bg-[#111726]/80 dark:hover:border-cyan-400/50 sm:p-8";

const facts = [
  { label: "Role", value: "Web & Agentic AI Developer" },
  { label: "Focus", value: "Web apps, AI agents & Python apps" },
  { label: "Education", value: "BSc, Khairpur University (2024)" },
  { label: "Open to", value: "Freelance & full-time roles" },
];

const whatIDo = [
  {
    title: "Spec First",
    description:
      "Every project starts with a clear written spec, so the build stays focused, predictable and on schedule.",
    icon: <FaLightbulb />,
    gradient: "from-cyan-500 to-blue-800",
  },
  {
    title: "Modern Web Development",
    description:
      "I design and build fast, responsive and SEO-friendly websites and web apps using Next.js, TypeScript and Tailwind CSS.",
    icon: <FaCode />,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "AI Chatbots & RAG Systems",
    description:
      "I create chatbots that answer from your own data, helping businesses support customers and capture leads around the clock.",
    icon: <FaRobot />,
    gradient: "from-blue-500 to-violet-600",
  },
  {
    title: "Agentic AI & Automation",
    description:
      "I build AI agents that plan, use tools and finish multi-step tasks, turning repetitive work into automated workflows.",
    icon: <FaBrain />,
    gradient: "from-fuchsia-500 to-violet-600",
  },
];

const principles = [
  {
    title: "Problem First",
    description:
      "I start by understanding your goal, then choose the right solution.",
    icon: <FaLightbulb />,
  },
  {
    title: "Clean, Scalable Code",
    description:
      "Readable, maintainable code that is easy to extend as you grow.",
    icon: <FaCode />,
  },
  {
    title: "Clear Communication",
    description: "Regular updates and honest timelines, with no surprises.",
    icon: <FaComments />,
  },
  {
    title: "Always Learning",
    description:
      "I keep up with new AI and web technologies to deliver modern solutions.",
    icon: <FaSyncAlt />,
  },
];

const timeline = [
  {
    title: "Bachelor of Science (BSc)",
    place: "Khairpur University",
    period: "Completed 2024",
    description:
      "Completed my degree and built the analytical foundation behind my software career.",
  },
  {
    title: "Agentic AI & Modern Web Development",
    place: "Self-directed learning & projects",
    period: "Ongoing",
    description:
      "Deepening my expertise in agentic AI, LLM integration, RAG systems and AI-powered web applications through hands-on projects.",
  },
];

const SectionTitle = ({
  eyebrow,
  title,
  highlight,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
}) => (
  <motion.div {...reveal()} className="mb-10 text-center sm:mb-12">
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-400 sm:text-sm">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
      {title}{" "}
      <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
        {highlight}
      </span>
    </h2>
  </motion.div>
);

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white px-4 pb-20 pt-28 text-slate-900 transition-colors duration-300 dark:bg-[#0b0f19] dark:text-white sm:px-6 sm:pt-32 lg:px-8 lg:pb-28"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-violet-500 opacity-15 blur-[100px] dark:opacity-25 sm:h-[450px] sm:w-[450px] sm:blur-[160px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[220px] w-[220px] rounded-full bg-cyan-400 opacity-15 blur-[100px] dark:opacity-20 sm:h-[360px] sm:w-[360px] sm:blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-20 sm:space-y-24">
        {/* ============ Intro ============ */}
        <div>
          <motion.div {...reveal()} className="mb-10 text-center sm:mb-14">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-400 sm:text-sm">
              About Me
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Building
              <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
                Smart Web & AI Solutions
              </span>
            </h1>
          </motion.div>

          <div className="grid items-center gap-10 lg:grid-cols-5 lg:gap-14">
            {/* Photo */}
            <motion.div
              {...reveal(0.1)}
              className="mx-auto w-full max-w-xs lg:col-span-2 lg:max-w-sm"
            >
              <div className="relative">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-cyan-500 to-violet-600 opacity-30 blur-2xl" />
                <div className="relative rounded-3xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 p-1 shadow-2xl">
                  <div className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-white dark:bg-[#0b0f19]">
                    <Image
                      src="/img.jpg"
                      alt="Muhammad Taha, Web & Agentic AI Developer"
                      fill
                      sizes="(max-width: 1024px) 320px, 384px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div {...reveal(0.2)} className="lg:col-span-3">
              <h2 className="text-2xl font-bold sm:text-3xl">
                Hi, I&apos;m Muhammad Taha
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                <p>
                  I&apos;m a Web and Agentic AI Developer who turns ideas into
                  fast, reliable and intelligent digital products. I build
                  modern websites with Next.js and TypeScript, and I use Python
                  to create AI agents, RAG chatbots and custom apps that
                  automate real work.
                </p>
                <p>
                  My approach is simple: understand the problem first, then
                  build a clean, scalable solution that users enjoy and
                  businesses can rely on. Whether it&apos;s a high-performing
                  website, a customer-support chatbot or a multi-step AI agent,
                  I focus on quality, clarity and results.
                </p>
                <p>
                  I work spec-first with Claude Code, turning every feature into
                  a clear written spec, and I review and test everything myself
                  before it ships.
                </p>
                <p>
                  My approach is simple: understand the problem first, then
                  build a clean, scalable solution that users enjoy and
                  businesses can rely on. Whether it&apos;s a high-performing
                  website, a customer-support chatbot or a multi-step AI agent,
                  I focus on quality, clarity and results.
                </p>
              </div>

              {/* Quick facts */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-white/5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      {fact.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3 sm:gap-4">
                <Link
                  href="/Contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:scale-105 sm:text-base"
                >
                  Let&apos;s Work Together <FaArrowRight className="text-xs" />
                </Link>
                <a
                  href="/Cv/Taha-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300 sm:text-base"
                >
                  <FaFileDownload /> Download CV
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ============ What I Do ============ */}
        <div>
          <SectionTitle eyebrow="Expertise" title="What I" highlight="Do" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {whatIDo.map((item, index) => (
              <motion.div
                key={item.title}
                {...reveal(index * 0.1)}
                className="h-full"
              >
                <div className={`${cardClass} h-full`}>
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-2xl text-white shadow-lg`}
                  >
                    {item.icon}
                  </div>
                  <h3 className="mb-2 text-lg font-bold sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ============ My Approach ============ */}
        <div>
          <SectionTitle eyebrow="Values" title="My" highlight="Approach" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => (
              <motion.div
                key={item.title}
                {...reveal(index * 0.08)}
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-500/10 text-lg text-cyan-600 dark:text-cyan-400">
                    {item.icon}
                  </div>
                  <h3 className="mb-1 text-base font-bold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ============ Education & Goals ============ */}
        <div>
          <SectionTitle
            eyebrow="Journey"
            title="Education &"
            highlight="Goals"
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Education timeline */}
            <motion.div {...reveal()} className={cardClass}>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-lg text-white">
                  <FaGraduationCap />
                </div>
                <h3 className="text-lg font-bold sm:text-xl">
                  Education & Learning
                </h3>
              </div>

              <ol className="relative ml-3 space-y-8 border-l border-slate-200 pl-6 dark:border-white/15">
                {timeline.map((item) => (
                  <li key={item.title} className="relative">
                    <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 ring-4 ring-white dark:ring-[#111726]" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      {item.period}
                    </p>
                    <h4 className="mt-1 text-base font-bold">{item.title}</h4>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {item.place}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </motion.div>

            {/* Goals */}
            <motion.div
              {...reveal(0.1)}
              className="rounded-2xl border border-violet-500/40 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10 dark:border-violet-400/40 dark:bg-[#111726]/80 sm:p-8"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-600 text-lg text-white">
                  <FaBullseye />
                </div>
                <h3 className="text-lg font-bold sm:text-xl">My Goals</h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                My goal is to become a leading developer of AI-powered web
                solutions and autonomous agents: systems that combine real
                intelligence with great usability.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                I&apos;m constantly learning, experimenting and building, so the
                products I deliver stay modern, practical and ready for what
                comes next.
              </p>
            </motion.div>
          </div>
        </div>

        {/* ============ CTA ============ */}
        <motion.div
          {...reveal()}
          className="overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 p-8 text-center text-white shadow-xl shadow-violet-500/20 sm:p-12"
        >
          <h2 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">
            Let&apos;s build something great together
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90 sm:text-base">
            Have a website, chatbot or AI project in mind? I&apos;d love to hear
            about it.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/Contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:scale-105 sm:text-base"
            >
              Get in Touch <FaArrowRight className="text-xs" />
            </Link>
            <Link
              href="/Projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:text-base"
            >
              View My Work
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
