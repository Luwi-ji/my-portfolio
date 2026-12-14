export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://my-portfolio-amber-omega-95.vercel.app"
).replace(/\/$/, "");

export const profile = {
  name: "Lowel-Jay Rubino",
  handle: "luwiji",
  title: "Software Engineer & Product Builder",
  location: "Parañaque City, Philippines",
  email: "lowel.rubino29@gmail.com",
  resume: "/Rubino_Resume.pdf",
  intro:
    "I build web products for small teams: the database, the auth, the interface, and the deploy. Studiskarte is a student marketplace I shipped end to end and run today; Fal-premiere is a booking platform I co-founded and lead.",
  description:
    "Lowel-Jay Rubino (Luwiji) is a software engineer and product builder from the Philippines working across full-stack engineering, AI/ML, and cybersecurity. Founder of Studiskarte and co-founder of Fal-premiere.",
} as const;

export const links = {
  github: "https://github.com/Luwi-ji",
  linkedin: "https://www.linkedin.com/in/lowel-rubino/",
  tryhackme: "https://tryhackme.com/p/Luwiji",
  instagram: "https://www.instagram.com/lowel_j/",
  garden: "https://digitalgarden-three-sable.vercel.app",
  cyberNetworkPh: "https://www.facebook.com/share/g/1PARyoY95V/",
} as const;

/** Formspree endpoint carried over from the previous contact form. */
export const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/xdaqwqvg";

/**
 * `section` items scroll to an id on the home page; `route` items are pages.
 * Contact is not listed: it is the call-to-action button in the navbar.
 */
export const navItems = [
  { id: "home", label: "Home", href: "/", kind: "section" },
  { id: "about", label: "About", href: "/#about", kind: "section" },
  { id: "services", label: "Services", href: "/#services", kind: "section" },
  { id: "projects", label: "Projects", href: "/#projects", kind: "section" },
  { id: "experience", label: "Experience", href: "/#experience", kind: "section" },
  { id: "skills", label: "Skills", href: "/#skills", kind: "section" },
  { id: "writing", label: "Writing", href: "/#writing", kind: "section" },
  { id: "resume", label: "Resume", href: "/resume", kind: "route" },
] as const;
