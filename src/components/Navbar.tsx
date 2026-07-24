"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { NavItem } from "@/lib/types";

const GARDEN_URL = "https://digitalgarden-three-sable.vercel.app";

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Certs", href: "/#certifications" },
  { label: "Projects", href: "/#write-ups" },
  { label: "Blog", href: GARDEN_URL, external: true },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      if (window.scrollY < 100) setActiveSection("home");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = document.querySelectorAll("section[id]");
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => obs.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border-default bg-surface-base/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-1 font-mono text-lg font-bold tracking-tight text-text-primary"
        >
          <span className="text-accent">&gt;_</span>
          luwiji
          <span className="ml-0.5 h-4 w-[2px] animate-pulse bg-accent" />
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-5 bg-text-primary"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block h-0.5 w-5 bg-text-primary"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-5 bg-text-primary"
          />
        </button>

        <ul
          className={`absolute left-0 right-0 top-full flex-col border-b border-border-default bg-surface-base/95 backdrop-blur-md px-6 pb-4 pt-2 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-none md:bg-transparent md:p-0 md:backdrop-blur-none ${
            open ? "flex" : "hidden md:flex"
          }`}
        >
          {navItems.map((item) =>
            item.external ? (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group inline-flex items-center gap-1 py-2 text-sm text-text-muted transition-colors hover:text-accent md:py-0"
                >
                  {item.label}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path d="M7 7h10v10" />
                    <path d="M7 17 21 3" />
                  </svg>
                </a>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`relative py-2 text-sm transition-colors md:py-0 ${
                    (item.href === "/" && activeSection === "home") ||
                    item.href === `/#${activeSection}`
                      ? "text-accent"
                      : "text-text-muted hover:text-accent"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </div>
    </nav>
  );
}
