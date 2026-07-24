"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "./SectionHeading";

export default function Community() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="community"
      className="border-t border-border-default bg-surface-card px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start">
          <div className="min-w-0 flex-1">
            <SectionHeading
              label="community"
              title="Cyber Network PH"
            />
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4 text-text-secondary leading-relaxed"
            >
              <p className="text-text-primary font-semibold">
                A cybersecurity community for Filipinos.
              </p>
              <p>
                Founded to give students, IT pros, and curious minds a space to
                learn, connect, and grow together in cybersecurity.
              </p>
              <ul className="space-y-2">
                {[
                  "Learning resources & study tips",
                  "CTFs, labs & hands-on challenges",
                  "Career guidance & networking",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <span className="text-accent">▹</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex w-full shrink-0 flex-col gap-4 md:w-72"
          >
            <div className="rounded border border-border-default bg-surface-base p-5">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                Community Stats
              </h4>
              <div className="space-y-4">
                <div>
                  <span className="text-2xl font-bold text-accent font-mono">
                    2026
                  </span>
                  <p className="text-xs text-text-muted">Founded</p>
                </div>
                <div>
                  <span className="text-2xl font-bold text-accent font-mono">
                    PH
                  </span>
                  <p className="text-xs text-text-muted">Based in Philippines</p>
                </div>
                <div>
                  <span className="text-2xl font-bold text-accent font-mono">
                    Ethical
                  </span>
                  <p className="text-xs text-text-muted">Code of Conduct</p>
                </div>
              </div>
            </div>
            <a
              href="https://www.facebook.com/share/g/1PARyoY95V/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-accent px-5 py-2.5 text-sm font-semibold text-surface-base transition-all hover:bg-accent-dim hover:-translate-y-0.5 shadow-lg shadow-accent-glow"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Join on Facebook
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
