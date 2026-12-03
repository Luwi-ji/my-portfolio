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
    "I build software products, explore emerging technologies, and turn ideas into practical solutions. My work spans full-stack engineering, AI-powered applications, and cybersecurity, with a focus on building technology that solves meaningful real-world problems.",
  description:
    "Lowel-Jay Rubino (Luwiji) is a software engineer and product builder from the Philippines working across full-stack engineering, AI/ML, and cybersecurity. Founder of Studiskarte and co-founder of Fal-premiere.",
} as const;

export const links = {
  github: "https://github.com/Luwi-ji",
  linkedin: "https://www.linkedin.com/in/lowel-rubino/",
  tryhackme: "https://tryhackme.com/p/lowel.rubino29",
  garden: "https://digitalgarden-three-sable.vercel.app",
  cyberNetworkPh: "https://www.facebook.com/share/g/1PARyoY95V/",
} as const;

/** Formspree endpoint carried over from the previous contact form. */
export const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/xdaqwqvg";

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
] as const;
