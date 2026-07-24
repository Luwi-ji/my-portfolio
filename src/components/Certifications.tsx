"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "./SectionHeading";
import type { Certification } from "@/lib/types";

const certs: Certification[] = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    date: "2025",
    link: "https://www.credly.com/badges/1231bd57-d422-4a50-a64b-2e7c5f1208f6/public_url",
    badgeImage: "/my-portfolio/images/intro-to-cyber.png",
  },
  {
    title: "Ethical Hacker",
    issuer: "Cisco",
    date: "2025",
    link: "https://www.credly.com/badges/7fb2f5e9-ecac-4f9d-8344-c3d54ac2b3b5/public_url",
    badgeImage: "/my-portfolio/images/ethical-hacker.png",
  },
  {
    title: "Cyber Threat Management",
    issuer: "Cisco",
    date: "2025",
    link: "https://www.credly.com/badges/79d7fff3-830a-4bb6-b122-9c6f0327f31a/public_url",
    badgeImage: "/my-portfolio/images/cyber-threat-management.png",
  },
  {
    title: "Introduction to Modern AI",
    issuer: "Cisco",
    date: "2025",
    link: "https://www.credly.com/badges/5fb0a8aa-c6a5-49ab-b6a4-34e41e30883c/public_url",
    badgeImage: "/my-portfolio/images/intro-to-modern-ai.png",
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

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="certifications"
      className="border-t border-border-default px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading label="certs" title="Certifications" />
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid gap-5 sm:grid-cols-2"
        >
          {certs.map((cert) => (
            <motion.a
              key={cert.title}
              variants={item}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded border border-border-default bg-surface-card/60 p-5 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-accent-glow backdrop-blur-sm"
            >
              {cert.badgeImage && (
                <Image
                  src={cert.badgeImage}
                  alt={`${cert.title} badge`}
                  width={56}
                  height={56}
                  className="shrink-0 transition-transform group-hover:scale-110"
                />
              )}
              <div className="min-w-0">
                <p className="text-xs text-text-muted">{cert.issuer}</p>
                <h4 className="mt-0.5 font-semibold text-text-primary group-hover:text-accent transition-colors">
                  {cert.title}
                </h4>
                <p className="mt-1 text-xs text-text-muted">{cert.date}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
