"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface SectionHeadingProps {
  label: string;
  title: string;
}

export default function SectionHeading({
  label,
  title,
}: SectionHeadingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4 }}
      className="mb-12"
    >
      <p className="mb-3 font-mono text-sm text-accent">
        <span className="inline-block w-4 animate-pulse">❯</span> {label}
      </p>
      <div className="flex gap-4">
        <div className="w-0.5 shrink-0 bg-accent" />
        <h2 className="text-3xl font-bold tracking-tight text-text-primary">
          {title}
        </h2>
      </div>
    </motion.div>
  );
}
