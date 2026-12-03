"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/content/site";
import { Close, Download, Menu } from "@/components/ui/Icons";

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const hrefFor = (id: string) => (id === "home" ? "/" : `/#${id}`);
  const isActive = (id: string) =>
    onHome
      ? active === id
      : (id === "projects" && pathname.startsWith("/projects")) || (id === "writing" && pathname.startsWith("/writing"));

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent bg-bg/0"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center font-mono text-[15px] font-semibold tracking-tight text-fg"
          aria-label={`${profile.name}, home`}
        >
          <span className="text-accent">&gt;_</span>
          <span>{profile.handle}</span>
          <span className="ml-0.5 inline-block h-4 w-[7px] animate-blink bg-accent/80" aria-hidden="true" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={hrefFor(item.id)}
                aria-current={isActive(item.id) ? "true" : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive(item.id) ? "text-fg" : "text-fg-muted hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <Download size={14} />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <Close size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-line bg-bg shadow-2xl shadow-black/60 lg:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={hrefFor(item.id)}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.id) ? "true" : undefined}
                className={`flex items-center justify-between border-b border-line py-3 text-base last:border-0 ${
                  isActive(item.id) ? "text-fg" : "text-fg-secondary"
                }`}
              >
                {item.label}
                {isActive(item.id) && <span className="font-mono text-xs text-accent">●</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
