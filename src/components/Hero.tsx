"use client";

import { motion } from "framer-motion";
import StatBadge from "./StatBadge";

const GARDEN_URL = "https://digitalgarden-three-sable.vercel.app";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[85vh] items-center overflow-hidden px-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0, 229, 160, 0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="mb-4 font-mono text-sm text-accent">
            <span className="inline-block w-4 animate-pulse">❯</span> whoami
          </p>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Luwiji
          </h1>
          <p className="mt-2 text-xl text-accent sm:text-2xl font-mono">
            Aspiring Security Analyst
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary">
            I break systems to understand how to defend them. Currently chasing
            certifications, solving CTFs, and building the PH security community.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#write-ups"
              className="rounded bg-accent px-6 py-3 text-sm font-semibold text-surface-base transition-all hover:bg-accent-dim hover:-translate-y-0.5 shadow-lg shadow-accent-glow"
            >
              Explore My Work
            </a>
            <a
              href="#certifications"
              className="rounded border border-border-default bg-surface-card/60 px-6 py-3 text-sm font-medium text-text-primary backdrop-blur-sm transition-all hover:border-accent hover:-translate-y-0.5 hover:bg-surface-card"
            >
              View Credentials
            </a>
            <a
              href={GARDEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 px-6 py-3 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
            >
              Read Blog
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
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
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="mt-16 flex items-center gap-8 border-t border-border-default pt-6"
        >
          <StatBadge value={15} label="TryHackMe" suffix="%" />
          <div className="h-8 w-px bg-border-default" />
          <StatBadge value={4} label="Certifications" />
          <div className="h-8 w-px bg-border-default" />
          <StatBadge value={4} label="Write-ups" />
          <div className="h-8 w-px bg-border-default" />
          <StatBadge value={1} label="Community" />
        </motion.div>
      </div>
    </section>
  );
}
