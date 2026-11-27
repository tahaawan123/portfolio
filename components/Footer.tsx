"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiOutlineMail } from "react-icons/hi";
import { FiPhoneCall } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaRegCopy,
  FaCheck,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";

const EMAIL = "tahaawan598@gmail.com";
const PHONE_DISPLAY = "+92 308 2520161";
const PHONE_RAW = "+923082520161";
const WHATSAPP_NUMBER = "923082520161";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/About", label: "About" },
  { href: "/Services", label: "Services" },
  { href: "/Projects", label: "Projects" },
  { href: "/Contact", label: "Contact" },
];

const serviceLinks = [
  "Website Development",
  "AI Chatbots",
  "RAG Chatbots",
  "Agentic AI Solutions",
  "Python Apps & Automation",
];

const socialLinks = [
  {
    href: "https://github.com/tahaawan123",
    icon: <FaGithub />,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/muhammad-taha-4735912b6/",
    icon: <FaLinkedin />,
    label: "LinkedIn",
  },
  {
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: <FaWhatsapp />,
    label: "WhatsApp",
  },
  {
    href: `mailto:${EMAIL}`,
    icon: <HiOutlineMail />,
    label: "Email",
  },
];

const linkClass =
  "text-sm text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300";

const headingClass =
  "mb-5 text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white";

const Footer = () => {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const copyToClipboard = async (text: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-slate-50 text-slate-700 transition-colors duration-300 dark:border-white/10 dark:bg-[#080b14] dark:text-slate-300">
      {/* Top accent line + soft glows */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-56 w-56 rounded-full bg-violet-500 opacity-10 blur-[100px] dark:opacity-15" />
      <div className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-cyan-400 opacity-10 blur-[100px] dark:opacity-15" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="sm:col-span-2 lg:col-span-4"
          >
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 text-sm font-extrabold text-white shadow-md">
                MT
              </span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                Muhammad Taha
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Web & Agentic AI Developer building modern websites,
              Python-powered AI agents, RAG chatbots and automation apps.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.92 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-lg text-slate-700 transition-colors hover:border-cyan-500 hover:text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-2"
          >
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <h3 className={headingClass}>Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link href="/Services" className={linkClass}>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="sm:col-span-2 lg:col-span-3"
          >
            <h3 className={headingClass}>Get In Touch</h3>
            <ul className="space-y-4">
              {/* Email */}
              <li className="flex items-start gap-3">
                <HiOutlineMail className="mt-0.5 shrink-0 text-xl text-cyan-600 dark:text-cyan-400" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${EMAIL}`}
                      className={`${linkClass} break-all`}
                    >
                      {EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(EMAIL, "email")}
                      aria-label="Copy email address"
                      className="shrink-0 text-slate-400 transition-colors hover:text-cyan-600 dark:hover:text-cyan-300"
                    >
                      {copied === "email" ? (
                        <FaCheck className="text-emerald-500" />
                      ) : (
                        <FaRegCopy />
                      )}
                    </button>
                  </div>
                  {copied === "email" && (
                    <span role="status" className="text-xs text-emerald-600 dark:text-emerald-400">
                      Copied to clipboard
                    </span>
                  )}
                </div>
              </li>

              {/* Phone */}
              <li className="flex items-start gap-3">
                <FiPhoneCall className="mt-0.5 shrink-0 text-xl text-cyan-600 dark:text-cyan-400" />
                <div>
                  <div className="flex items-center gap-2">
                    <a href={`tel:${PHONE_RAW}`} className={linkClass}>
                      {PHONE_DISPLAY}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(PHONE_RAW, "phone")}
                      aria-label="Copy phone number"
                      className="shrink-0 text-slate-400 transition-colors hover:text-cyan-600 dark:hover:text-cyan-300"
                    >
                      {copied === "phone" ? (
                        <FaCheck className="text-emerald-500" />
                      ) : (
                        <FaRegCopy />
                      )}
                    </button>
                  </div>
                  {copied === "phone" && (
                    <span role="status" className="text-xs text-emerald-600 dark:text-emerald-400">
                      Copied to clipboard
                    </span>
                  )}
                </div>
              </li>

              {/* Location */}
              <li className="flex items-start gap-3">
                <IoLocationOutline className="mt-0.5 shrink-0 text-xl text-cyan-600 dark:text-cyan-400" />
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Karachi, Pakistan
                </span>
              </li>
            </ul>

            <Link
              href="/Contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition hover:shadow-lg hover:shadow-cyan-500/30"
            >
              Start a Project
            </Link>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 py-6 text-center dark:border-white/10 sm:flex-row sm:text-left">
          <p className="text-sm text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} Muhammad Taha. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-sm text-slate-500">
              Made with <FaHeart className="text-red-500" /> in Pakistan
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-sm text-slate-600 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;