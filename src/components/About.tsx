"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "./SectionHeading";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="border-t border-border-default bg-surface-card px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-12 md:flex-row md:items-start">
          <div className="min-w-0 flex-1">
            <SectionHeading label="about" title="About Me" />
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4 text-text-secondary leading-relaxed"
            >
              <p>
                I&apos;m <strong className="text-text-primary">Luwiji</strong>, a
                senior CS student who breaks systems to understand how to defend
                them — from network recon to post-exploitation.
              </p>
              <p>
                Currently working through TryHackMe learning paths, earning Cisco
                certifications, and writing detailed walkthroughs to solidify what
                I learn.
              </p>
            </motion.div>
          </div>
          <div className="w-full shrink-0 md:w-80">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded border border-border-default bg-surface-base p-5"
            >
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
              Quick Facts
            </h4>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-text-muted">Location</span>
                <p className="text-text-primary">Philippines</p>
              </div>
              <div>
                <span className="text-text-muted">Education</span>
                <p className="text-text-primary">
                  TUP-Manila — BS Computer Science
                </p>
              </div>
              <div>
                <span className="text-text-muted">Focus</span>
                <p className="text-text-primary">
                  Network Security · Threat Intel · CTFs
                </p>
              </div>
              <div>
                <span className="text-text-muted">Status</span>
                <p className="text-accent font-mono text-xs">Open to Work</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      </div>
    </section>
  );
}
