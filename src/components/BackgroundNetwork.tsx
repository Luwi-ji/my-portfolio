"use client";

import { useEffect, useRef } from "react";

type MovementType = "drift" | "sweep" | "pulse";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  glowColor: string;
  brightness: number;
  targetBrightness: number;
  pulsePhase: number;
  pulseSpeed: number;
  sparkTimer: number;
  sparking: boolean;
  driftMultiplier: number;
  dirChangeTimer: number;
  type: MovementType;
  originX: number;
  originY: number;
  sweepAngle: number;
  sweepSpeed: number;
  sweepRadius: number;
}

const CONNECTION_DIST = 170;
const MOUSE_INFLUENCE = 300;
const DRIFTER_COUNT = 160;
const SWEEPER_COUNT = 60;
const PULSER_COUNT = 50;
const AMBIENT_GRID_SIZE = 100;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export default function BackgroundNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const palette = [
      { color: "rgba(0, 229, 160, 0.4)", glow: "0, 229, 160" },
      { color: "rgba(56, 189, 248, 0.35)", glow: "56, 189, 248" },
      { color: "rgba(0, 229, 160, 0.3)", glow: "0, 229, 160" },
      { color: "rgba(245, 158, 11, 0.5)", glow: "245, 158, 11" },
      { color: "rgba(56, 189, 248, 0.25)", glow: "56, 189, 248" },
      { color: "rgba(0, 229, 160, 0.35)", glow: "0, 229, 160" },
    ];

    function pickPalette() {
      return palette[Math.floor(Math.random() * palette.length)];
    }

    function rand(min: number, max: number) {
      return min + Math.random() * (max - min);
    }

    const nodes: Node[] = [];

    for (let i = 0; i < DRIFTER_COUNT; i++) {
      const p = pickPalette();
      const r = rand(1.2, 4);
      const angle = Math.random() * Math.PI * 2;
      const dm = rand(0.3, 1.7);
      nodes.push({
        x: rand(0, canvas.width),
        y: rand(0, canvas.height),
        vx: Math.cos(angle) * dm * 0.2,
        vy: Math.sin(angle) * dm * 0.2,
        radius: r,
        baseRadius: r,
        color: p.color,
        glowColor: p.glow,
        brightness: rand(0.5, 1),
        targetBrightness: 1,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: rand(0.005, 0.02),
        sparkTimer: rand(100, 400),
        sparking: false,
        driftMultiplier: dm,
        dirChangeTimer: rand(60, 260),
        type: "drift",
        originX: 0,
        originY: 0,
        sweepAngle: 0,
        sweepSpeed: 0,
        sweepRadius: 0,
      });
    }

    for (let i = 0; i < SWEEPER_COUNT; i++) {
      const p = pickPalette();
      const r = rand(1.5, 3.5);
      nodes.push({
        x: rand(0, canvas.width),
        y: rand(0, canvas.height),
        vx: 0,
        vy: 0,
        radius: r,
        baseRadius: r,
        color: p.color,
        glowColor: p.glow,
        brightness: rand(0.4, 0.9),
        targetBrightness: 1,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: rand(0.003, 0.01),
        sparkTimer: rand(200, 600),
        sparking: false,
        driftMultiplier: 1,
        dirChangeTimer: 0,
        type: "sweep",
        originX: rand(0, canvas.width),
        originY: rand(0, canvas.height),
        sweepAngle: Math.random() * Math.PI * 2,
        sweepSpeed: rand(0.002, 0.006),
        sweepRadius: rand(60, Math.max(canvas.width, canvas.height) * 0.5),
      });
    }

    for (let i = 0; i < PULSER_COUNT; i++) {
      const p = pickPalette();
      const r = rand(1, 3);
      const angle = Math.random() * Math.PI * 2;
      const dm = rand(0.1, 0.4);
      nodes.push({
        x: rand(0, canvas.width),
        y: rand(0, canvas.height),
        vx: Math.cos(angle) * dm * 0.15,
        vy: Math.sin(angle) * dm * 0.15,
        radius: r,
        baseRadius: r,
        color: p.color,
        glowColor: p.glow,
        brightness: rand(0.3, 0.7),
        targetBrightness: 1,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: rand(0.008, 0.025),
        sparkTimer: rand(100, 500),
        sparking: false,
        driftMultiplier: dm,
        dirChangeTimer: rand(120, 400),
        type: "pulse",
        originX: 0,
        originY: 0,
        sweepAngle: 0,
        sweepSpeed: 0,
        sweepRadius: 0,
      });
    }

    if (prefersReduced) {
      ctx.fillStyle = "rgba(0, 229, 160, 0.08)";
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            ctx.strokeStyle = `rgba(0, 229, 160, ${0.15 * (1 - dist / CONNECTION_DIST)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      return () => window.removeEventListener("resize", resize);
    }

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = {
        x: clamp(e.clientX, 0, canvas.width),
        y: clamp(e.clientY, 0, canvas.height),
      };
    };

    const onLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener("mousemove", onMouse, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const animate = () => {
      const w = canvas.width;
      const h = canvas.height;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const mousePresent = mx > -500;

      ctx.clearRect(0, 0, w, h);

      const ambientGrid: number[] = [];
      const gridCols = Math.ceil(w / AMBIENT_GRID_SIZE);

      for (let idx = 0; idx < nodes.length; idx++) {
        const n = nodes[idx];

        if (n.type === "drift") {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0) { n.x = 0; n.vx *= -1; }
          if (n.x > w) { n.x = w; n.vx *= -1; }
          if (n.y < 0) { n.y = 0; n.vy *= -1; }
          if (n.y > h) { n.y = h; n.vy *= -1; }
          n.dirChangeTimer -= 1;
          if (n.dirChangeTimer <= 0) {
            const angle = Math.random() * Math.PI * 2;
            n.vx += Math.cos(angle) * n.driftMultiplier * 0.15;
            n.vy += Math.sin(angle) * n.driftMultiplier * 0.15;
            n.dirChangeTimer = 80 + Math.random() * 300;
          }
          n.vx += (Math.random() - 0.5) * 0.02 * n.driftMultiplier;
          n.vy += (Math.random() - 0.5) * 0.02 * n.driftMultiplier;
          const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
          const maxSpeed = 0.2 + n.driftMultiplier * 0.25;
          if (speed > maxSpeed) {
            n.vx = (n.vx / speed) * maxSpeed;
            n.vy = (n.vy / speed) * maxSpeed;
          }
        } else if (n.type === "sweep") {
          n.sweepAngle += n.sweepSpeed;
          n.x = n.originX + Math.cos(n.sweepAngle) * n.sweepRadius;
          n.y = n.originY + Math.sin(n.sweepAngle * 0.7) * n.sweepRadius * 0.6;
          if (n.x < -50) { n.originX = w + 50; n.x = n.originX + Math.cos(n.sweepAngle) * n.sweepRadius; }
          if (n.x > w + 50) { n.originX = -50; n.x = n.originX + Math.cos(n.sweepAngle) * n.sweepRadius; }
          if (n.y < -50) { n.originY = h + 50; n.y = n.originY + Math.sin(n.sweepAngle * 0.7) * n.sweepRadius * 0.6; }
          if (n.y > h + 50) { n.originY = -50; n.y = n.originY + Math.sin(n.sweepAngle * 0.7) * n.sweepRadius * 0.6; }
          n.sweepRadius += Math.sin(n.sweepAngle * 0.1) * 0.02;
          n.sweepRadius = clamp(n.sweepRadius, 30, Math.max(w, h) * 0.6);
        } else {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0) { n.x = 0; n.vx *= -1; }
          if (n.x > w) { n.x = w; n.vx *= -1; }
          if (n.y < 0) { n.y = 0; n.vy *= -1; }
          if (n.y > h) { n.y = h; n.vy *= -1; }
          n.dirChangeTimer -= 1;
          if (n.dirChangeTimer <= 0) {
            const angle = Math.random() * Math.PI * 2;
            n.vx += Math.cos(angle) * n.driftMultiplier * 0.12;
            n.vy += Math.sin(angle) * n.driftMultiplier * 0.12;
            n.dirChangeTimer = 150 + Math.random() * 400;
          }
          n.vx += (Math.random() - 0.5) * 0.01 * n.driftMultiplier;
          n.vy += (Math.random() - 0.5) * 0.01 * n.driftMultiplier;
          const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
          const maxSpeed = 0.08 + n.driftMultiplier * 0.15;
          if (speed > maxSpeed) {
            n.vx = (n.vx / speed) * maxSpeed;
            n.vy = (n.vy / speed) * maxSpeed;
          }
        }

        const mdx = mx - n.x;
        const mdy = my - n.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mousePresent && mDist < MOUSE_INFLUENCE && mDist > 0.1) {
          const repel = (1 - mDist / MOUSE_INFLUENCE) * 1.5;
          const normX = mdx / mDist;
          const normY = mdy / mDist;
          n.x -= normX * repel;
          n.y -= normY * repel;
          n.vx -= normX * repel * 0.04;
          n.vy -= normY * repel * 0.04;
        }

        const gx = Math.floor(n.x / AMBIENT_GRID_SIZE);
        const gy = Math.floor(n.y / AMBIENT_GRID_SIZE);
        const gi = gy * gridCols + gx;
        ambientGrid[gi] = (ambientGrid[gi] || 0) + 1;

        n.pulsePhase += n.pulseSpeed;
        const pulse = 0.7 + 0.3 * Math.sin(n.pulsePhase);
        const ambientDensity = ambientGrid[gi] || 0;
        const densityBoost = clamp(ambientDensity / 6, 0, 1) * 0.3;

        n.sparkTimer -= 1;
        if (n.sparkTimer <= 0) {
          n.sparking = true;
          n.sparkTimer = 200 + Math.random() * 500;
        }
        if (n.sparking) {
          n.targetBrightness = 2 + Math.random() * 0.5;
          n.sparking = false;
        }

        const dx = mx - n.x;
        const dy = my - n.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (mousePresent && dist < MOUSE_INFLUENCE) {
          const influence = 1 - dist / MOUSE_INFLUENCE;
          n.targetBrightness = 1.5 + influence * 1.8;
        } else {
          n.targetBrightness = pulse + densityBoost;
        }

        n.brightness = lerp(n.brightness, n.targetBrightness, 0.08);

        const drawRadius = n.baseRadius * clamp(n.brightness, 0.3, 2.5);
        const bright = clamp(n.brightness, 0, 2.5);

        if (mousePresent && dist < MOUSE_INFLUENCE) {
          const influence = 1 - dist / MOUSE_INFLUENCE;
          ctx.shadowColor = `rgba(${n.glowColor}, ${0.5 * influence})`;
          ctx.shadowBlur = 20 * influence;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, drawRadius, 0, Math.PI * 2);

        if (mousePresent && dist < MOUSE_INFLUENCE) {
          const influence = 1 - dist / MOUSE_INFLUENCE;
          ctx.fillStyle = `rgba(56, 189, 248, ${0.5 + 0.5 * influence})`;
        } else if (bright > 1.5) {
          const parts = n.glowColor.split(",");
          const r = parseInt(parts[0]);
          const g = parseInt(parts[1]);
          const b = parseInt(parts[2]);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.4 + (bright - 1.5) * 0.3})`;
        } else {
          ctx.fillStyle = n.color;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (let i = 0; i < nodes.length; i++) {
        const ai = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const bj = nodes[j];
          const dx = ai.x - bj.x;
          const dy = ai.y - bj.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const baseOpacity = 1 - dist / CONNECTION_DIST;
            const avgBright = (ai.brightness + bj.brightness) / 2;
            const brightBoost = clamp(avgBright - 0.5, 0, 2);

            const midX = (ai.x + bj.x) / 2;
            const midY = (ai.y + bj.y) / 2;
            const mdx = mx - midX;
            const mdy = my - midY;
            const mouseDist = Math.sqrt(mdx * mdx + mdy * mdy);
            const mouseBoost = mousePresent && mouseDist < MOUSE_INFLUENCE
              ? 1 + (1 - mouseDist / MOUSE_INFLUENCE) * 5
              : 1;

            const opacity = 0.12 * baseOpacity * mouseBoost * (1 + brightBoost * 0.5);
            ctx.strokeStyle = `rgba(0, 229, 160, ${clamp(opacity, 0, 1)})`;
            ctx.lineWidth = 0.7 * mouseBoost;
            ctx.beginPath();
            ctx.moveTo(ai.x, ai.y);
            ctx.lineTo(bj.x, bj.y);
            ctx.stroke();
          }
        }
      }

      if (mousePresent) {
        let closestNode = nodes[0];
        let closestDistSq = Infinity;
        for (let i = 0; i < nodes.length; i++) {
          const dx = mx - nodes[i].x;
          const dy = my - nodes[i].y;
          const d = dx * dx + dy * dy;
          if (d < closestDistSq) {
            closestDistSq = d;
            closestNode = nodes[i];
          }
        }

        if (closestDistSq < MOUSE_INFLUENCE * MOUSE_INFLUENCE) {
          const fade = 1 - Math.sqrt(closestDistSq) / MOUSE_INFLUENCE;
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.3 * fade})`;
          ctx.lineWidth = 1.5 * fade;
          ctx.setLineDash([4, 6]);
          ctx.beginPath();
          ctx.moveTo(mx, my);
          ctx.lineTo(closestNode.x, closestNode.y);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full"
    />
  );
}
