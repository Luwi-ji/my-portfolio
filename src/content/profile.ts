export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  current: boolean;
  summary: string;
  points: string[];
  stack: string[];
  project?: string;
}

export const experience: ExperienceItem[] = [
  {
    role: "Co-Founder & Full-Stack Software Engineer",
    org: "Fal-premiere",
    period: "Nov 2026 – Present",
    current: true,
    summary: "Building a property management and booking platform from the ground up.",
    points: [
      "Designed the application architecture and phased delivery plan for reservations, payment verification, and multi-role property operations.",
      "Implemented authentication with revocable sessions and role-based access control for guests, owners, housekeepers, and staff.",
      "Wrote the database migrations, including database-level protection against double bookings and an append-only payment ledger.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Auth.js"],
    project: "fal-premiere",
  },
  {
    role: "Founder & Full-Stack Software Engineer",
    org: "Studiskarte",
    period: "Oct 2026 – Present",
    current: true,
    summary: "Founded and build a student marketplace PWA, live at studiskarte.com.",
    points: [
      "Built the product end to end in Next.js and TypeScript on PostgreSQL: listings, buyer–seller messaging, offers, reservations, and reviews.",
      "Implemented school-email authentication, role-based access control, admin two-factor authentication, and rate limiting.",
      "Built moderation, reporting, and child-safety safeguards, plus privacy-focused consent and data-retention flows.",
      "Coordinate cross-functional teams across engineering, UI/UX, QA, and marketing, and lead startup pitches, institutional partnerships, and go-to-market initiatives.",
      "Grew the platform to 51–100 registered users.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Cloudflare R2", "Vercel"],
    project: "studiskarte",
  },
  {
    role: "AI/ML Engineering Intern",
    org: "Wika PH",
    period: "Oct 2026 – Present",
    current: true,
    summary: "Developing an AI-powered customer support chatbot.",
    points: [
      "Developing a FastAPI webhook backend that integrates with Facebook Messenger through the Meta Graph API.",
      "Building Retrieval-Augmented Generation with Supabase and Qdrant to ground answers in company content.",
      "Integrating automated email notifications and transactional messaging through Brevo SMTP.",
    ],
    stack: ["Python", "FastAPI", "Meta Graph API", "Supabase", "Qdrant", "Brevo"],
    project: "wika-ph-chatbot",
  },
  {
    role: "Cybersecurity Engineer Intern",
    org: "Netsectap",
    period: "Sep 2026 – Dec 2026",
    current: false,
    summary: "Vulnerability assessment and network security in hands-on lab environments.",
    points: [
      "Conducted vulnerability assessment exercises with Tenable Nessus to identify and analyze potential security weaknesses in network environments.",
      "Performed hands-on cybersecurity labs covering vulnerability management, network security, and security assessment methodologies.",
      "Prepared technical documentation and write-ups detailing assessment findings, security concepts, and practical learning outcomes.",
    ],
    stack: ["Tenable Nessus", "Linux", "Network Security", "VMware"],
  },
];

export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "Programming & Frontend",
    items: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS", "React", "React Native", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Backend & Databases",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Flask",
      "REST APIs",
      "Webhooks",
      "PostgreSQL",
      "Supabase",
      "Neon",
      "Firebase",
      "Prisma ORM",
      "Drizzle ORM",
    ],
  },
  {
    label: "Cybersecurity",
    items: ["Vulnerability Assessment", "Vulnerability Scanning", "Network Security", "Tenable Nessus", "Linux Administration"],
  },
  {
    label: "Cloud & DevOps",
    items: ["Vercel", "Render", "Cloudflare R2", "CI/CD", "GitHub Actions"],
  },
  {
    label: "Tools",
    items: [
      "Git",
      "GitHub",
      "Claude Code",
      "Figma",
      "VMware",
      "Ubuntu",
      "Sentry",
      "Resend",
      "Auth.js",
      "OpenCV",
      "NumPy",
      "Roboflow",
    ],
  },
];

export interface Credential {
  title: string;
  issuer: string;
  date: string;
  href: string;
  badge: string;
}

export const credentials: Credential[] = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    date: "2025",
    href: "https://www.credly.com/badges/1231bd57-d422-4a50-a64b-2e7c5f1208f6/public_url",
    badge: "/images/intro-to-cyber.png",
  },
  {
    title: "Ethical Hacker",
    issuer: "Cisco",
    date: "2025",
    href: "https://www.credly.com/badges/7fb2f5e9-ecac-4f9d-8344-c3d54ac2b3b5/public_url",
    badge: "/images/ethical-hacker.png",
  },
  {
    title: "Cyber Threat Management",
    issuer: "Cisco",
    date: "2025",
    href: "https://www.credly.com/badges/79d7fff3-830a-4bb6-b122-9c6f0327f31a/public_url",
    badge: "/images/cyber-threat-management.png",
  },
  {
    title: "Introduction to Modern AI",
    issuer: "Cisco",
    date: "2025",
    href: "https://www.credly.com/badges/5fb0a8aa-c6a5-49ab-b6a4-34e41e30883c/public_url",
    badge: "/images/intro-to-modern-ai.png",
  },
];

export const education = {
  school: "Technological University of the Philippines – Manila",
  degree: "BS Computer Science",
  period: "Aug 2023 – Present",
  notes: ["Dean's Lister, first to second year"],
};

export interface BeyondItem {
  title: string;
  role: string;
  date: string;
  body: string;
  href?: string;
}

export const beyond: BeyondItem[] = [
  {
    title: "Google Search Day",
    role: "Invited panel speaker",
    date: "2026",
    body: "Panel at the Google Philippines office on Google Search and emerging AI-powered search experiences, featured among seven Filipino Gen Z creators.",
    href: "https://www.lionheartv.net/2026/06/what-are-you-searching-for-how-7-filipino-gen-zs-are-redefining-success-with-the-help-of-google-search/",
  },
  {
    title: "Cyber Network PH",
    role: "Community builder",
    date: "2026",
    body: "A cybersecurity community for Filipino students, IT professionals, and curious learners: study resources, hands-on challenges, and career guidance.",
    href: "https://www.facebook.com/share/g/1PARyoY95V/",
  },
  {
    title: "AWS User Group e:Novators PH: Featured Startup Founders",
    role: "Founder, featured speaker",
    date: "Nov 2026",
    body: "Featured as the founder of Studiskarte in a startup founders session run by the group's Start-Up Development Office.",
    href: "https://www.instagram.com/p/DgUaducI5P2/",
  },
  {
    title: "BENTA: Studiskarte startup pitch",
    role: "Founder, pitch presenter",
    date: "2026",
    body: "Presented Studiskarte at the Technological University of the Philippines, covering the problem, the solution, and its potential impact on the university community.",
    href: "https://www.facebook.com/share/1ANNwQb6sc/",
  },
  {
    title: "Jollibee Bida Best: Bida Pinoy",
    role: "Featured Bida Pinoy",
    date: "June 2026",
    body: "Selected as one of five featured Bida Pinoy, recognized for an entrepreneurial journey in food entrepreneurship and community involvement.",
    href: "https://www.facebook.com/share/p/1ExVS7wFWZ/",
  },
  {
    title: "Google Developer Groups on Campus – TUP Manila",
    role: "UI/UX Designer",
    date: "Nov 2023 – Aug 2024",
    body: "Designed the user interface of the chapter's official GDGoC – TUP Manila website.",
    href: "https://www.facebook.com/share/p/1M2C2pk78v/",
  },
  {
    title: "The Philippine Artisan – Manila",
    role: "Junior Staff Writer",
    date: "Nov 2023 – Aug 2024",
    body: "Selected as one of 32 junior staff from 225 applicants; wrote event coverage, features, and opinion columns, and interviewed students and faculty.",
    href: "https://www.facebook.com/share/p/19gUxExjJN/",
  },
];
