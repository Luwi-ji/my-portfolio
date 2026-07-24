"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "./SectionHeading";

export default function Resume() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="resume"
      className="border-t border-border-default px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          label="resume"
          title="Resume"
        />
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="rounded border border-border-default bg-surface-card/60 p-8 backdrop-blur-sm"
        >
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <div className="flex h-24 w-20 items-center justify-center rounded border border-border-default bg-surface-base shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-accent"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" x2="8" y1="13" y2="13" />
                <line x1="16" x2="8" y1="17" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-text-primary">
                Download Resume
              </h4>
              <p className="mt-1 text-sm text-text-secondary">
                View my full background, education, certifications, and
                experience.
              </p>
              <p className="mt-0.5 text-xs text-text-muted font-mono">
                PDF · Last updated Jan 2026
              </p>
            </div>
            <a
              href="/my-portfolio/Rubino_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-accent px-5 py-2.5 text-sm font-semibold text-surface-base transition-all hover:bg-accent-dim hover:-translate-y-0.5 shadow-lg shadow-accent-glow shrink-0"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" x2="12" y1="15" y2="3" />
              </svg>
              Download
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
