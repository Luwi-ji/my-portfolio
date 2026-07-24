"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "./SectionHeading";
import type { Project } from "@/lib/types";

const projects: Project[] = [
  {
    title: "Networking is Everywhere",
    description:
      "Understanding why networking is foundational to cybersecurity — IP/MAC addresses, IPv4 vs IPv6, and the ping command.",
    tags: ["Networking", "THM", "Write-up"],
    link: "https://digitalgarden-three-sable.vercel.app/",
  },
  {
    title: "Every Network Has a Design",
    description:
      "Exploring LAN topologies — Star, Bus, and Ring — and how network design affects reliability and performance.",
    tags: ["Networking", "Topology", "LAN"],
    link: "https://digitalgarden-three-sable.vercel.app/cybersecurity/blogs/002-every-network-has-a-design/",
  },
  {
    title: "The Devices That Keep Networks Running",
    description:
      "How switches and routers work together to move data within and between networks.",
    tags: ["Networking", "Switch", "Router"],
    link: "https://digitalgarden-three-sable.vercel.app/cybersecurity/blogs/003-the-devices-that-keep-networks-running/",
  },
  {
    title: "How to Split Large Networks",
    description:
      "An introduction to subnetting, subnet masks, and why dividing networks keeps them organized.",
    tags: ["Networking", "Subnetting", "IP"],
    link: "https://digitalgarden-three-sable.vercel.app/cybersecurity/blogs/004-how-to-split-large-networks/",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Writeups() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="write-ups"
      className="border-t border-border-default px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          label="write-ups"
          title="Write-ups"
        />
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid gap-5 sm:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={item}
              className="group flex flex-col rounded border border-border-default bg-surface-card/60 p-5 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-accent-glow backdrop-blur-sm"
            >
              <h4 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
                {project.title}
              </h4>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-surface-elevated px-2 py-0.5 text-xs font-mono text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-accent transition-colors hover:text-accent-dim"
                  >
                    Read Write-up →
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-text-muted transition-colors hover:text-accent"
                  >
                    GitHub →
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
