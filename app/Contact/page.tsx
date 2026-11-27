"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiOutlineMail } from "react-icons/hi";
import { FiPhoneCall } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import {
  FaWhatsapp,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";

const EMAIL = "tahaawan598@gmail.com";
const PHONE_DISPLAY = "0308 2520161";
const PHONE_LINK = "03082520161";
const WHATSAPP_NUMBER = "923082520161"; 

const services = [
  "Website Development",
  "AI Chatbot",
  "RAG Chatbot",
  "Agentic AI Solution",
  "Python App & Automation",
  "E-commerce & CMS",
  "Other",
];

const contactInfo = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: <HiOutlineMail />,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    label: "WhatsApp",
    value: PHONE_DISPLAY,
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: <FaWhatsapp />,
    gradient: "from-emerald-500 to-green-600",
    external: true,
  },
  {
    label: "Phone",
    value: PHONE_DISPLAY,
    href: `tel:${PHONE_LINK}`,
    icon: <FiPhoneCall />,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    label: "Location",
    value: "Karachi, Pakistan",
    href: "https://www.google.com/maps/search/?api=1&query=Karachi",
    icon: <IoLocationOutline />,
    gradient: "from-amber-500 to-orange-600",
    external: true,
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300";

type Status = "idle" | "loading" | "success" | "error";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  website: "", // honeypot (hidden)
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.service) {
      setStatus("error");
      setFeedback("Please select the service you are interested in.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setFeedback(
        "Thank you! Your message has been sent. I'll get back to you soon."
      );
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  };

  const handleWhatsApp = () => {
    const text = [
      "Hello Muhammad,",
      `I'm ${form.name || "interested in your services"}.`,
      `Service: ${form.service || "Not selected yet"}`,
      form.message ? `\n${form.message}` : "",
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white px-4 pb-20 pt-28 text-slate-900 transition-colors duration-300 dark:bg-[#0b0f19] dark:text-white sm:px-6 sm:pt-32 lg:px-8 lg:pb-28"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-violet-500 opacity-15 blur-[100px] dark:opacity-25 sm:h-[450px] sm:w-[450px] sm:blur-[160px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[220px] w-[220px] rounded-full bg-cyan-400 opacity-15 blur-[100px] dark:opacity-20 sm:h-[360px] sm:w-[360px] sm:blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-400 sm:text-sm">
            Contact
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Let&apos;s{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
              Work Together
            </span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base lg:text-lg">
            Have a website, chatbot or AI project in mind? Choose a service,
            tell me about your idea and I&apos;ll get back to you with a clear
            plan.
          </p>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600" />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
          {/* ============ Left: Contact info ============ */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-2"
          >
            {contactInfo.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 dark:border-white/10 dark:bg-[#111726]/80 dark:hover:border-cyan-400/50 sm:p-5"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-2xl text-white shadow-md transition-transform group-hover:scale-110`}
                >
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
                    {item.value}
                  </p>
                </div>
              </Link>
            ))}

            {/* Socials */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/5">
              <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
                Find me online
              </p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/tahaawan123"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/15 dark:text-slate-300 dark:hover:text-cyan-300"
                >
                  <FaGithub className="text-lg" />
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-taha-4735912b6/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/15 dark:text-slate-300 dark:hover:text-cyan-300"
                >
                  <FaLinkedin className="text-lg" />
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                I usually reply within 24 hours.
              </p>
            </div>
          </motion.div>

          {/* ============ Right: Form ============ */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#111726]/80 dark:shadow-black/30 sm:p-8 lg:col-span-3"
          >
            <h2 className="text-xl font-bold sm:text-2xl">
              Tell me about your project
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Fields marked with * are required.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                    className={`${inputClass} h-12`}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={`${inputClass} h-12`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone / WhatsApp{" "}
                  <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+92 300 1234567"
                  autoComplete="tel"
                  className={`${inputClass} h-12`}
                />
              </div>

              {/* Service selector */}
              <div>
                <span className={labelClass}>
                  What do you need? *
                </span>
                <div
                  role="group"
                  aria-label="Select a service"
                  className="flex flex-wrap gap-2"
                >
                  {services.map((service) => {
                    const selected = form.service === service;
                    return (
                      <button
                        key={service}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setForm((prev) => ({ ...prev, service }))
                        }
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                          selected
                            ? "border-transparent bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-md shadow-violet-500/20"
                            : "border-slate-300 bg-white text-slate-700 hover:border-cyan-500 hover:text-cyan-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={3000}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe your project, goals and timeline..."
                  className={`${inputClass} resize-none py-3`}
                />
              </div>

              {/* Honeypot  */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              {/* Status message */}
              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <FaCheckCircle className="mt-0.5 shrink-0" />
                  {feedback}
                </div>
              )}
              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
                >
                  <FaExclamationCircle className="mt-0.5 shrink-0" />
                  {feedback}
                </div>
              )}

              {/* Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:scale-[1.02] hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100 sm:text-base"
                >
                  {status === "loading" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="text-sm" /> Send Message
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/50 px-6 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/10 dark:text-emerald-300 sm:text-base"
                >
                  <FaWhatsapp className="text-lg" /> WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;