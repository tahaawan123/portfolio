"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaRobot,
  FaDatabase,
  FaBrain,
  FaCogs,
  FaShoppingCart,
  FaCheckCircle,
  FaArrowRight,
  FaSearch,
  FaPencilRuler,
  FaCode,
  FaRocket,
} from "react-icons/fa";

const services = [
  {
    title: "Website Development",
    description:
      "Fast, modern and SEO-friendly websites for businesses, startups and personal brands.",
    icon: <FaLaptopCode />,
    gradient: "from-cyan-500 to-blue-600",
    features: [
      "Business sites, landing pages & portfolios",
      "Mobile-first, fully responsive design",
      "Speed, SEO & analytics optimization",
    ],
    tags: ["Next.js", "React","TypeScript", "Tailwind CSS"],
  },
  {
    title: "AI Chatbots",
    description:
      "Smart chatbots that answer customer questions, capture leads and support your visitors 24/7.",
    icon: <FaRobot />,
    gradient: "from-blue-500 to-indigo-600",
    features: [
      "Customer support & FAQ automation",
      "Lead capture and booking assistants",
      "Embedded directly in your website",
    ],
    tags: ["LLMs", "Prompt Engineering", "Chat UI"],
  },
  {
    title: "RAG Chatbots",
    description:
      "Chatbots that answer from your own documents, website content or knowledge base, with accurate, grounded replies.",
    icon: <FaDatabase />,
    gradient: "from-violet-500 to-purple-600",
    features: [
      "Chat with PDFs, docs and company data",
      "Vector search with accurate context",
      "Fewer wrong answers than a plain chatbot",
    ],
    tags: ["RAG", "Gemini API", "PostgreSQL"],
  },
  {
    title: "Agentic AI Solutions",
    description:
      "AI agents that plan, use tools and complete multi-step tasks on their own, so your team doesn't have to.",
    icon: <FaBrain />,
    gradient: "from-fuchsia-500 to-violet-600",
    features: [
      "Task-driven agents with tool calling",
      "Multi-agent workflows",
      "Custom logic built around your process",
    ],
    tags: ["LangChain", "Chainlit", "Python"],
    badge: "AI Specialty",
  },
  {
    title: "Business Automation",
    description:
      "Automate repetitive work like data entry, follow-ups and reports, and save hours every week.",
    icon: <FaCogs />,
    gradient: "from-emerald-500 to-cyan-600",
    features: [
      "Workflow and API integrations",
      "Data cleaning and reporting scripts",
      "AI-assisted processing of emails & files",
    ],
    tags: ["Python", "APIs", "Automation"],
  },
  {
    title: "E-commerce & CMS",
    description:
      "Online stores and content-managed websites that you can update yourself, without touching code.",
    icon: <FaShoppingCart />,
    gradient: "from-amber-500 to-orange-600",
    features: [
      "Product catalogs and shopping cart",
      "Easy content updates with a CMS",
      "Scalable and secure architecture",
    ],
    tags: ["Next.js", "Sanity CMS", "API Integration"],
  },
];

const process = [
  {
  step: "01",
  title: "Discover & Spec",
  description: "We define your goals, and I turn them into a clear written spec.",
  icon: <FaSearch />,
},
  {
    step: "02",
    title: "Discover",
    description: "We discuss your goals, users and requirements.",
    icon: <FaSearch />,
  },
  {
    step: "03",
    title: "Design",
    description: "I plan the structure and design for your approval.",
    icon: <FaPencilRuler />,
  },
  {
    step: "04",
    title: "Build",
    description: "Clean, tested code with regular progress updates.",
    icon: <FaCode />,
  },
  {
    step: "05",
    title: "Launch & Support",
    description: "Deployment, handover and ongoing support.",
    icon: <FaRocket />,
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-slate-50 px-4 pb-20 pt-28 text-slate-900 transition-colors duration-300 dark:bg-[#0b0f19] dark:text-white sm:px-6 sm:pt-32 lg:px-8 lg:pb-28"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[260px] w-[260px] -translate-x-1/2 rounded-full bg-violet-500 opacity-15 blur-[100px] dark:opacity-20 sm:h-[420px] sm:w-[420px] sm:blur-[160px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[220px] w-[220px] rounded-full bg-cyan-400 opacity-15 blur-[100px] sm:h-[360px] sm:w-[360px] sm:blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-400 sm:text-sm">
            Services
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            What I Can{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
              Build for You
            </span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base lg:text-lg">
            From high-performing websites to intelligent AI chatbots and agents,
            I deliver end-to-end solutions that save time, improve customer
            experience and help your business grow.
          </p>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600" />
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
              className="h-full"
            >
              <article className="group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-white/10 dark:bg-[#111726]/80 dark:hover:border-cyan-400/50 sm:p-8">
                {service.badge && (
                  <span className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-3 py-1 text-[11px] font-semibold text-white">
                    {service.badge}
                  </span>
                )}

                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${service.gradient} text-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
                >
                  {service.icon}
                </div>

                <h2 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                  {service.title}
                </h2>
                <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {service.description}
                </p>

                <ul className="mb-5 space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <FaCheckCircle className="mt-0.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mb-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto border-t border-slate-100 pt-4 dark:border-white/10">
                  <Link
                    href="/Contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 transition-all hover:gap-3 dark:text-cyan-300"
                  >
                    Get a quote <FaArrowRight className="text-xs" />
                  </Link>
                </div>
              </article>
            </motion.div>
          ))}
        </div>

        {/* How I work */}
        <div className="mt-20 sm:mt-24">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              How I{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
                Work
              </span>
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
              A simple, transparent process from idea to launch.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111726]/80"
              >
                <span className="absolute right-5 top-4 text-3xl font-extrabold text-slate-200 dark:text-white/10">
                  {item.step}
                </span>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-500/10 text-lg text-cyan-600 dark:text-cyan-400">
                  {item.icon}
                </div>
                <h3 className="mb-1 text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 p-8 text-center text-white shadow-xl shadow-violet-500/20 sm:mt-20 sm:p-12"
        >
          <h2 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90 sm:text-base">
            Tell me about your idea and I&apos;ll get back to you with a clear
            plan and timeline.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/Contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:scale-105 sm:text-base"
            >
              Start a Project <FaArrowRight className="text-xs" />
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

export default Services;