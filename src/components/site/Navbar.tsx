"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/content/site";
import { ArrowRight, Close, Menu } from "@/components/ui/Icons";

/** Pages outside the home page that belong to a nav item. */
const routeOwners: Record<string, string> = { projects: "/projects", writing: "/writing", resume: "/resume" };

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
    const ids = [...navItems.filter((n) => n.kind === "section").map((n) => n.id), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [onHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (id: string) =>
    onHome ? active === id : routeOwners[id] !== undefined && pathname.startsWith(routeOwners[id]);
  const contactActive = onHome && active === "contact";

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        open
          ? "border-line bg-bg"
          : scrolled
            ? "border-line bg-bg/80 backdrop-blur-md"
            : "border-transparent bg-bg/0"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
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

        <ul className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={isActive(item.id) ? (item.kind === "route" ? "page" : "true") : undefined}
                className={`relative py-2 text-[13px] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-[var(--ease-out-expo)] before:absolute before:-inset-y-3 before:inset-x-0 before:content-[''] ${
                  isActive(item.id) ? "text-fg after:scale-x-100" : "text-fg-muted after:scale-x-0 hover:text-fg hover:after:scale-x-100"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            aria-current={contactActive ? "true" : undefined}
            className="group inline-flex h-11 items-center gap-1.5 rounded-md bg-fg px-4 text-[13px] font-medium text-bg transition-colors duration-200 hover:bg-accent"
          >
            Contact
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-fg lg:hidden"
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
        className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-bg lg:hidden"
      >
        <div className="mx-auto flex min-h-full max-w-[84rem] flex-col px-5 pb-10 pt-6 sm:px-8">
          <ul className="border-t border-line">
            {navItems.map((item, i) => (
              <li key={item.id} className="animate-fade-up border-b border-line" style={{ animationDelay: `${i * 45}ms` }}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.id) ? (item.kind === "route" ? "page" : "true") : undefined}
                  className={`flex items-baseline gap-5 py-4 font-serif text-[2.4rem] leading-none tracking-[-0.02em] ${
                    isActive(item.id) ? "text-fg" : "text-fg-secondary"
                  }`}
                >
                  <span className="font-mono text-[11px] tracking-normal text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                  {isActive(item.id) && <span className="ml-auto h-1.5 w-1.5 self-center rounded-full bg-accent" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-12">
            <p className="eyebrow text-fg-muted">Get in touch</p>
            <a href={`mailto:${profile.email}`} className="mt-3 block break-all text-xl text-fg">
              {profile.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
