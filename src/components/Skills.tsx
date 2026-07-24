"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "./SectionHeading";
import type { SkillCategory } from "@/lib/types";

const skillCategories: SkillCategory[] = [
  {
    label: "Programming",
    skills: [
      { name: "Python", level: 80 },
      { name: "JavaScript", level: 70 },
      { name: "Java", level: 65 },
      { name: "C / C++", level: 60 },
    ],
  },
  {
    label: "Cybersecurity",
    skills: [
      { name: "Nmap", level: 75 },
      { name: "Wireshark", level: 70 },
      { name: "Network Security", level: 65 },
      { name: "SIEM Concepts", level: 45 },
    ],
  },
  {
    label: "Tools & Workflow",
    skills: [
      { name: "VS Code & Git", level: 80 },
      { name: "MS Office Suite", level: 80 },
      { name: "Linux Administration", level: 65 },
      { name: "OSINT", level: 60 },
    ],
  },
  {
    label: "Core Competencies",
    skills: [
      { name: "Problem Solving", level: 85 },
      { name: "Communication", level: 80 },
      { name: "Collaboration", level: 75 },
      { name: "Project Management", level: 70 },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className="border-t border-border-default bg-surface-card px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading label="skills" title="Skills & Tools" />
        <div
          ref={ref}
          className="grid gap-8 sm:grid-cols-2"
        >
          {skillCategories.map((cat) => (
            <div key={cat.label}>
              <h4 className="mb-4 text-sm font-semibold text-text-secondary uppercase tracking-wider">
                {cat.label}
              </h4>
              <div className="space-y-3">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-sm font-mono text-text-primary">
                        {skill.name}
                      </span>
                      <span className="text-xs text-text-muted font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface-elevated">
                      <motion.div
                        className="h-full rounded-full bg-accent"
                        initial={{ width: 0 }}
                        animate={
                          isInView ? { width: `${skill.level}%` } : {}
                        }
                        transition={{
                          duration: 0.8,
                          delay: 0.1,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
