"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  FaHome,
  FaUser,
  FaConciergeBell,
  FaProjectDiagram,
  FaEnvelope,
  FaBars,
  FaSun,
  FaMoon,
  FaGithub,
  FaLinkedin,
  FaArrowRight,
} from "react-icons/fa";

const navLinks = [
  { href: "/", label: "Home", icon: <FaHome /> },
  { href: "/About", label: "About", icon: <FaUser /> },
  { href: "/Services", label: "Services", icon: <FaConciergeBell /> },
  { href: "/Projects", label: "Projects", icon: <FaProjectDiagram /> },
  { href: "/Contact", label: "Contact", icon: <FaEnvelope /> },
];


const socials = [
  { href: "https://github.com/tahaawan123", label: "GitHub", icon: <FaGithub /> },
  { href: "https://www.linkedin.com/in/muhammad-taha-4735912b6/", label: "LinkedIn", icon: <FaLinkedin /> },
];

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
    >
      {mounted ? (
        isDark ? <FaSun className="text-base" /> : <FaMoon className="text-base" />
      ) : (
        <span className="block h-4 w-4" />
      )}
    </button>
  );
};

const Header = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        isScrolled
          ? "border-slate-200 bg-white/85 py-2 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-[#0b0f19]/85 dark:shadow-black/30"
          : "border-transparent bg-white/60 py-3 dark:bg-[#0b0f19]/60 md:py-4"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3" aria-label="Taha Awan - Home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 text-sm font-extrabold text-white shadow-md transition-transform group-hover:scale-105">
            TA
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              Taha Awan
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
              Web & Agentic AI Developer
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-slate-900/5 ring-1 ring-slate-900/10 dark:bg-white/10 dark:ring-white/10"
                    />
                  )}
                  <span className={active ? "text-cyan-600 dark:text-cyan-400" : ""}>
                    {link.icon}
                  </span>
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right side actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          {/* Desktop CTA */}
          <Link
            href="/Contact"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition hover:shadow-lg hover:shadow-cyan-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0b0f19] lg:inline-flex"
          >
            Hire Me <FaArrowRight className="text-xs" />
          </Link>

          {/* Mobile Menu */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 transition hover:border-cyan-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 lg:hidden"
              >
                <FaBars className="text-base" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[85%] max-w-sm border-l border-slate-200 bg-white p-0 text-slate-900 dark:border-white/10 dark:bg-[#0b0f19] dark:text-white"
            >
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate to the pages of this portfolio
              </SheetDescription>

              <div className="flex h-full flex-col px-5 pb-8 pt-16">
                <ul className="space-y-2">
                  {navLinks.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition ${
                            active
                              ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-md"
                              : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                          }`}
                        >
                          <span className={active ? "text-white" : "text-cyan-600 dark:text-cyan-400"}>
                            {link.icon}
                          </span>
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  href="/Contact"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/40 px-4 py-3 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-500/10 dark:text-cyan-300"
                >
                  Hire Me <FaArrowRight className="text-xs" />
                </Link>

                <div className="mt-auto border-t border-slate-200 pt-5 dark:border-white/10">
                  <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
                    Web & Agentic AI Developer
                  </p>
                  <div className="flex gap-3">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-cyan-300"
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-cyan-400 to-violet-600"
      />
    </header>
  );
};

export default Header;