"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive node network behind the page: drifting nodes link up when close,
 * the cursor pushes them away, brightens nearby links, and traces a dashed
 * line to the nearest node. Draws one static frame under reduced motion and
 * pauses while the tab is hidden.
 */

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rgb: string;
  alpha: number;
  phase: number;
  speed: number;
  glow: number;
  sparkIn: number;
  wanderIn: number;
}

const LINK_DIST = 150;
const MOUSE_RADIUS = 220;
const ACCENT = "94, 227, 161";
const PALETTE = [ACCENT, ACCENT, ACCENT, "169, 173, 181", "125, 211, 252", "242, 192, 99"];

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function spawn(w: number, h: number): Node {
  const angle = Math.random() * Math.PI * 2;
  const v = rand(0.05, 0.25);
  return {
    x: rand(0, w),
    y: rand(0, h),
    vx: Math.cos(angle) * v,
    vy: Math.sin(angle) * v,
    r: rand(0.8, 2.2),
    rgb: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    alpha: rand(0.3, 0.7),
    phase: Math.random() * Math.PI * 2,
    speed: rand(0.006, 0.02),
    glow: 0,
    sparkIn: rand(120, 600),
    wanderIn: rand(60, 260),
  };
}

export default function BackgroundNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999, active: false };
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const prevW = w || window.innerWidth;
      const prevH = h || window.innerHeight;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Density scales with viewport area so phones stay light and wide screens stay full.
      const target = Math.round(Math.min(170, Math.max(45, (w * h) / 9500)));
      for (const n of nodes) {
        n.x *= w / prevW;
        n.y *= h / prevH;
      }
      while (nodes.length < target) nodes.push(spawn(w, h));
      nodes = nodes.slice(0, target);
    };

    const step = (n: Node) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      n.x = Math.min(w, Math.max(0, n.x));
      n.y = Math.min(h, Math.max(0, n.y));

      if (--n.wanderIn <= 0) {
        const a = Math.random() * Math.PI * 2;
        n.vx += Math.cos(a) * 0.06;
        n.vy += Math.sin(a) * 0.06;
        n.wanderIn = rand(80, 320);
      }
      const sp = Math.hypot(n.vx, n.vy);
      if (sp > 0.35) {
        n.vx = (n.vx / sp) * 0.35;
        n.vy = (n.vy / sp) * 0.35;
      }

      if (mouse.active) {
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < MOUSE_RADIUS && d > 0.1) {
          const force = (1 - d / MOUSE_RADIUS) * 1.2;
          n.x += (dx / d) * force;
          n.y += (dy / d) * force;
        }
      }

      if (--n.sparkIn <= 0) {
        n.glow = 1;
        n.sparkIn = rand(300, 900);
      }
      n.glow *= 0.96;
      n.phase += n.speed;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Links: faint by default, brighter near the cursor.
      ctx.lineWidth = 0.7;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          if (dx > LINK_DIST || dx < -LINK_DIST) continue;
          const dy = a.y - b.y;
          if (dy > LINK_DIST || dy < -LINK_DIST) continue;
          const d = Math.hypot(dx, dy);
          if (d >= LINK_DIST) continue;
          let alpha = 0.13 * (1 - d / LINK_DIST);
          if (mouse.active) {
            const md = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y);
            if (md < MOUSE_RADIUS) alpha *= 1 + (1 - md / MOUSE_RADIUS) * 4;
          }
          ctx.strokeStyle = `rgba(${ACCENT}, ${Math.min(alpha, 0.5)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Nodes.
      let nearest: Node | null = null;
      let nearestD = MOUSE_RADIUS;
      for (const n of nodes) {
        const pulse = 0.75 + 0.25 * Math.sin(n.phase);
        let influence = 0;
        if (mouse.active) {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (d < MOUSE_RADIUS) influence = 1 - d / MOUSE_RADIUS;
          if (d < nearestD) {
            nearestD = d;
            nearest = n;
          }
        }
        const light = Math.max(influence, n.glow);
        const alpha = Math.min(1, n.alpha * pulse + light * 0.6);
        if (light > 0.05) {
          ctx.shadowColor = `rgba(${n.rgb}, ${0.6 * light})`;
          ctx.shadowBlur = 14 * light;
        }
        ctx.fillStyle = `rgba(${n.rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * (1 + light * 0.8), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Dashed tracer from the cursor to the closest node.
      if (nearest) {
        const fade = 1 - nearestD / MOUSE_RADIUS;
        ctx.strokeStyle = `rgba(${ACCENT}, ${0.35 * fade})`;
        ctx.lineWidth = 1.2 * fade;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(mouse.x, mouse.y);
        ctx.lineTo(nearest.x, nearest.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    };

    const loop = () => {
      for (const n of nodes) step(n);
      draw();
      frame = requestAnimationFrame(loop);
    };

    resize();

    if (reduced) {
      draw();
      const onResizeStatic = () => {
        resize();
        draw();
      };
      window.addEventListener("resize", onResizeStatic);
      return () => window.removeEventListener("resize", onResizeStatic);
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(loop);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
