"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface StatBadgeProps {
  value: number;
  label: string;
  suffix?: string;
}

export default function StatBadge({
  value,
  label,
  suffix,
}: StatBadgeProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1000;
    const steps = 30;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <motion.span
        className="text-2xl font-bold text-accent font-mono"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {displayValue}
        {suffix ?? ""}
      </motion.span>
      <span className="text-xs text-text-muted mt-1 whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}
