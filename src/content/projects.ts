export type ProjectCategory = "Full-Stack" | "AI / ML" | "Security" | "Web";

export type ProjectStatus =
  | "Live · Ongoing"
  | "In development"
  | "Ongoing"
  | "Live"
  | "Academic project"
  | "Prototype";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "github";
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  period: string;
  /** Team context, shown next to the role so individual work is never conflated with team work. */
  team?: string;
  status: ProjectStatus;
  featured: boolean;
  categories: ProjectCategory[];
  stack: string[];
  /** Short highlights shown on cards. */
  highlights: string[];
  metric?: { value: string; label: string };
  overview: string;
  problem: string;
  contributions: string[];
  teamContributions?: string;
  architecture: string[];
  challenges: { title: string; body: string }[];
  outcomes: string[];
  links: ProjectLink[];
  images: ProjectImage[];
}

export const projects: Project[] = [
  {
    slug: "studiskarte",
    name: "Studiskarte",
    tagline: "A student marketplace for academic communities",
    role: "Founder & Full-Stack Software Engineer",
    period: "Oct 2026 – Present",
    team: "Founder-led product",
    status: "Live · Ongoing",
    featured: true,
    categories: ["Full-Stack", "Security"],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Neon",
      "Drizzle ORM",
      "Tailwind CSS",
      "Cloudflare R2",
      "Resend",
      "Sentry",
      "Vercel",
      "GitHub Actions",
    ],
    highlights: [
      "Verified school-email sign-up, roles, and access control",
      "Listings, buyer–seller messaging, offers, and handover scheduling",
      "Reporting, moderation, and child-safety safeguards",
    ],
    metric: { value: "51–100", label: "registered users" },
    overview:
      "Studiskarte is a Progressive Web App where students discover, buy, and sell within their own academic communities. Students post a Showcase (something they offer) or a Wishlist (something they need), then complete the whole deal inside a single conversation: message, offer or reserve, agree on a public on-campus handover, and leave a review.",
    problem:
      "Students already trade textbooks, uniforms, food, and services, but they do it in general-purpose marketplaces and social media groups with no assurance that the other person is a fellow student and no structure for meeting safely. Studiskarte scopes the marketplace to verified school communities and builds safety into the flow itself.",
    contributions: [
      "Founded the product and own it end to end: product direction, architecture, implementation, deployment, and operations.",
      "Designed the PostgreSQL schema and its migration history with Drizzle ORM, covering identity, listings, messaging, offers, deals, reviews, notifications, and moderation.",
      "Built authentication and access control: school-email one-time codes, Google sign-in, role-based access, admin two-factor authentication, and per-email and per-IP rate limiting.",
      "Implemented marketplace workflows: listings with photo uploads to Cloudflare R2, in-thread messaging, offers and reservations, handover scheduling, and reviews.",
      "Built trust-and-safety tooling: user reports (including a dedicated child-safety reason), blocking, a blocked-words filter, an admin moderation dashboard, and an audited, optional ID verification flow.",
      "Coordinate cross-functional teams across engineering, UI/UX, QA, and marketing, and lead startup pitches, institutional partnerships, and go-to-market initiatives.",
    ],
    architecture: [
      "Next.js App Router application in TypeScript, deployed on Vercel as an installable PWA with web push notifications.",
      "PostgreSQL on Neon accessed through Drizzle ORM, with versioned SQL migrations applied before each deploy.",
      "Domain logic organized into modules (deals, messaging, posts, discovery, safety, moderation, verification, notifications) behind route handlers.",
      "Photo storage on Cloudflare R2 with server-side resizing; transactional email through Resend; error monitoring with Sentry.",
      "Scheduled jobs (offer and deal expiry, handover reminders, free-tier usage health checks) run on Vercel Cron and GitHub Actions; CI runs type checking, linting, migrations, tests, and a production build.",
    ],
    challenges: [
      {
        title: "Abuse-resistant sign-up on a free-tier email budget",
        body: "One-time codes are hashed, short-lived, and attempt-limited, with rate limits per email and per IP. Responses never reveal whether an account exists, and the daily sign-up budget is capped so a flood of requests cannot exhaust the email quota needed for safety alerts.",
      },
      {
        title: "Safety for a community that includes minors",
        body: "A listing is hidden as soon as it receives a child-safety report, pending review. ID verification is optional, stored privately, logs every image view, and deletes images once a decision is made.",
      },
      {
        title: "Privacy by design",
        body: "Consent capture, account deletion, and data-retention rules are modeled in the database so that the product's handling of personal data is enforceable in code, not just in policy.",
      },
    ],
    outcomes: [
      "Live at studiskarte.com with 51–100 registered users.",
      "Pitched at BENTA at the Technological University of the Philippines and featured in AWS User Group e:Novators Philippines' startup founders session.",
      "Ongoing: the product is under active development and launch hardening.",
    ],
    links: [{ label: "studiskarte.com", href: "https://studiskarte.com/", kind: "live" }],
    images: [
      {
        src: "/projects/studiskarte/post.webp",
        alt: "Studiskarte New Showcase post form with photo upload, title, category, and price fields",
        width: 450,
        height: 900,
        caption: "Creating a Showcase listing",
      },
      {
        src: "/projects/studiskarte/meetup.webp",
        alt: "Studiskarte reservation screen proposing a handover day, time, and on-campus meeting place",
        width: 450,
        height: 743,
        caption: "Reserving and proposing a handover",
      },
      {
        src: "/projects/studiskarte/profile.webp",
        alt: "Studiskarte student profile screen",
        width: 450,
        height: 900,
        caption: "Student profile",
      },
      {
        src: "/projects/studiskarte/myposts.webp",
        alt: "Studiskarte list of a student's own posts",
        width: 450,
        height: 900,
        caption: "Managing your posts",
      },
    ],
  },
  {
    slug: "fal-premiere",
    name: "Fal-premiere",
    tagline: "Property management and booking platform",
    role: "Co-Founder & Full-Stack Software Engineer",
    period: "Nov 2026 – Present",
    team: "Co-founded venture",
    status: "In development",
    featured: true,
    categories: ["Full-Stack", "Security"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Auth.js", "Tailwind CSS", "Playwright", "GitHub Actions"],
    highlights: [
      "Multi-role access: guests, owners, housekeepers, and staff",
      "Reservation holds with database-level double-booking protection",
      "Authentication with revocable sessions and migration-driven schema",
    ],
    overview:
      "Fal-premiere is a property management and booking platform that coordinates reservations, property operations, and the people involved in each stay. It is being built in phases; this page describes the parts that exist today.",
    problem:
      "Managed rentals involve guests, property owners, housekeepers, and operations staff, each with different responsibilities and permissions. Coordinating reservations, payment verification, and turnovers across them in chat threads and spreadsheets is error-prone. Fal-premiere models those workflows and permissions explicitly.",
    contributions: [
      "Designed the application architecture and the phased delivery plan.",
      "Implemented authentication with database-backed sessions that can be revoked per device or across all devices.",
      "Built role-based access control, where one account can hold several roles and acts under one active role per session.",
      "Wrote the database migrations, including constraints that prevent overlapping reservations and an append-only, balanced ledger for payments.",
      "Implemented the first end-to-end workflow: reservation hold → guest payment proof → staff verification → ledger entry.",
    ],
    architecture: [
      "Next.js and TypeScript application on PostgreSQL.",
      "Writes go through database functions guarded by row-level security, so access rules live next to the data.",
      "Money is stored as integer centavos; ledger entries cannot be modified after they are written.",
      "Automated database tests and end-to-end tests run in CI.",
    ],
    challenges: [
      {
        title: "Preventing double bookings",
        body: "Overlapping reservations are rejected by an exclusion constraint in PostgreSQL rather than by application checks alone, so concurrent requests cannot both succeed.",
      },
      {
        title: "Trustworthy manual payment verification",
        body: "Without a payment gateway in the first version, guests upload proof of payment. Duplicate references and re-used proof images are detected server-side before staff verify them.",
      },
    ],
    outcomes: [
      "Booking, payment verification, identity, and role management are implemented.",
      "Ongoing: listings and search, housekeeping operations, payouts, and reviews are planned for later phases and are not yet available.",
    ],
    links: [],
    images: [],
  },
  {
    slug: "wika-ph-chatbot",
    name: "Wika PH Support Chatbot",
    tagline: "AI-powered customer support for Wika PH",
    role: "AI/ML Engineering Intern",
    period: "Oct 2026 – Present",
    team: "Internship project at Wika PH",
    status: "Ongoing",
    featured: false,
    categories: ["AI / ML"],
    stack: ["Python", "FastAPI", "Meta Graph API", "Supabase", "Qdrant", "Webhooks", "Brevo"],
    highlights: [
      "Webhook backend for Facebook Messenger via the Meta Graph API",
      "Retrieval-Augmented Generation over company knowledge",
      "Automated email notifications",
    ],
    overview:
      "A customer support chatbot for Wika PH that answers questions on the company's Facebook page by combining conversational AI with a webhook backend.",
    problem:
      "Support questions arrive through Messenger at all hours. A retrieval-grounded assistant can answer common questions consistently and route the rest to people.",
    contributions: [
      "Researched and documented the system design: Meta webhook security and permissions, AI provider options, RAG versus prompt-only approaches, and Philippine data privacy considerations.",
      "Developing the FastAPI webhook service that receives Messenger events and replies through the Meta Graph API.",
      "Building the retrieval layer with Supabase and Qdrant to ground answers in Wika PH content.",
      "Integrating automated email notifications and transactional messaging through Brevo SMTP.",
    ],
    architecture: [
      "Messenger → Meta webhook → FastAPI service with request signature verification.",
      "Retrieval-Augmented Generation: relevant knowledge chunks are retrieved from a vector store (Qdrant) and passed to the language model.",
      "Supabase for application data; email notifications for escalations.",
    ],
    challenges: [
      {
        title: "Grounded answers",
        body: "Keeping responses accurate to Wika PH's actual content by retrieving context instead of relying on the model's general knowledge.",
      },
    ],
    outcomes: ["Ongoing internship work; not presented here as a production deployment."],
    links: [],
    images: [],
  },
  {
    slug: "leafguard",
    name: "LeafGuard",
    tagline: "AI-powered plant leaf analysis",
    role: "AI/ML Engineering Developer",
    period: "Nov – Dec 2025",
    status: "Prototype",
    featured: false,
    categories: ["AI / ML", "Web"],
    stack: ["Python", "Flask", "OpenCV", "NumPy", "Roboflow", "JavaScript"],
    highlights: [
      "Two-stage computer vision pipeline",
      "Rejects non-leaf images before classifying disease",
      "Flask inference API with a browser front end",
    ],
    overview:
      "LeafGuard is a web application that analyzes a photo of a potato leaf and reports the most likely disease with a confidence score.",
    problem:
      "Early identification of leaf disease helps growers act sooner. A simple upload-and-analyze flow makes a trained model usable without any setup.",
    contributions: [
      "Developed an image-processing application for plant leaf analysis using computer vision and inference technologies.",
      "Built the Flask inference endpoint and the OpenCV image-decoding pipeline that feeds the Roboflow models.",
      "Kept model API credentials out of source code by moving them into environment configuration.",
    ],
    architecture: [
      "A single POST /analyze endpoint decodes the uploaded image with OpenCV.",
      "Stage 1: a Roboflow classification model checks that the image is a potato leaf and rejects anything else.",
      "Stage 2: a disease classification model returns the top prediction and its confidence.",
      "Model identifiers are configurable through environment variables.",
    ],
    challenges: [
      {
        title: "Handling irrelevant input",
        body: "Gating inference behind a leaf-detection model avoids confident but meaningless disease predictions for unrelated photos.",
      },
    ],
    outcomes: ["Working end-to-end prototype with source code on GitHub."],
    links: [{ label: "GitHub", href: "https://github.com/Luwi-ji/Leaf-Guard", kind: "github" }],
    images: [],
  },
  {
    slug: "ebarangay",
    name: "eBarangay",
    tagline: "Barangay document request and management system",
    role: "Full-Stack Developer",
    period: "Oct – Nov 2026",
    status: "Prototype",
    featured: false,
    categories: ["Full-Stack", "Web"],
    stack: ["React", "JavaScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "Stripe"],
    highlights: [
      "Resident and staff portals with role-based access",
      "Request lifecycle with status history and audit logs",
      "Online payments through Supabase Edge Functions",
    ],
    overview:
      "eBarangay lets residents request barangay documents online and lets barangay staff process, track, and approve those requests.",
    problem:
      "Requesting documents such as clearances usually means repeated trips and paper-based tracking. Moving the request, review, and payment steps online gives residents visibility and gives staff a single queue.",
    contributions: [
      "Built the React front end, routing, and resident and staff dashboards.",
      "Designed the PostgreSQL schema on Supabase: profiles, document types, requests, status history, payments, notifications, audit logs, and settings.",
      "Implemented role-based access for residents, encoders, the barangay captain, and administrators, enforced with row-level security.",
      "Integrated Stripe payments through Supabase Edge Functions and hardened the payment flow.",
    ],
    architecture: [
      "React single-page application built with Vite and Tailwind CSS.",
      "Supabase for authentication, PostgreSQL, file storage (ID and signed document uploads), and Edge Functions.",
      "Analytics dashboard restricted to administrators and the barangay captain.",
    ],
    challenges: [
      {
        title: "Getting row-level security right",
        body: "Residents, encoders, captains, and admins see different slices of the same tables and storage buckets. Iterating on the RLS policies and storage rules was the core of making the system safe to use.",
      },
    ],
    outcomes: ["Functional resident and staff workflows with source code on GitHub."],
    links: [{ label: "GitHub", href: "https://github.com/Luwi-ji/barangay-system", kind: "github" }],
    images: [],
  },
  {
    slug: "tupniverse",
    name: "TUPniverse",
    tagline: "Interactive 360° campus map of TUP Manila",
    role: "Campus 360 Map Developer",
    period: "Oct – Nov 2026",
    team: "Team academic project",
    status: "Live",
    featured: false,
    categories: ["Web"],
    stack: ["HTML", "CSS", "JavaScript", "Firebase", "Panoee"],
    highlights: [
      "360° virtual tour of the campus",
      "Interactive navigation between campus locations",
    ],
    overview:
      "TUPniverse is a campus website for the Technological University of the Philippines – Manila built around an interactive 360° map, so students and visitors can explore the campus before they arrive.",
    problem:
      "New students and visitors often struggle to find buildings and offices on campus. A navigable virtual tour makes the layout familiar in advance.",
    contributions: [
      "Developed interactive campus mapping and navigation features, enabling students and visitors to explore university locations through a web-based Campus 360 experience.",
    ],
    teamContributions: "Built with a team; the repository is owned by a teammate.",
    architecture: [
      "Static website in HTML, CSS, and JavaScript hosted on GitHub Pages.",
      "360° tour embedded through Panoee; Firebase for supporting services.",
    ],
    challenges: [],
    outcomes: ["Publicly accessible on GitHub Pages."],
    links: [
      { label: "Live site", href: "https://smnthegr.github.io/TUPniverse/", kind: "live" },
    ],
    images: [],
  },
  {
    slug: "centro",
    name: "Centro",
    tagline: "Community platform for subdivisions and homeowners' associations",
    role: "Backend Developer & QA Specialist",
    period: "Oct – Nov 2026",
    team: "Team of five, academic project",
    status: "Academic project",
    featured: false,
    categories: ["Full-Stack", "Security"],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    highlights: [
      "Resident, admin, and security-guard portals",
      "Deny-by-default row-level security and audit logging",
      "Backend API routes and quality assurance",
    ],
    overview:
      "Centro is a web platform for residential communities: announcements, dues tracking, incident reports, and visitor logs, with separate portals for residents, administrators, and security guards.",
    problem:
      "Homeowners' associations coordinate announcements, dues, and gate security across disconnected channels. Centro brings them into one role-aware system.",
    contributions: [
      "Implemented the backend specification: Supabase schema, migrations, and API routes for users, residents, announcements, and payment approval.",
      "Set up authentication with role-based routing for administrators, residents, and security guards.",
      "Applied deny-by-default row-level security policies and an append-only audit log.",
      "Owned quality assurance and security review for the team.",
    ],
    teamContributions:
      "Built by a five-person team; the front-end design and other modules were led by teammates. Some modules, such as dues payments and the emergency button, are UI prototypes and are not connected to the backend.",
    architecture: [
      "Next.js App Router with TypeScript and Tailwind CSS.",
      "Supabase Auth with server-side session cookies; middleware routes each role to its portal.",
      "PostgreSQL tables for units, residents, dues, payments, announcements, visitors, and audit logs.",
    ],
    challenges: [
      {
        title: "Three audiences, one database",
        body: "Residents, admins, and guards need different read and write access to overlapping data. Policies start from deny-all and grant access per role.",
      },
    ],
    outcomes: ["Completed as an academic project with source code on GitHub."],
    links: [{ label: "GitHub", href: "https://github.com/kienserapio/Centro", kind: "github" }],
    images: [
      {
        src: "/projects/centro/admin.webp",
        alt: "Centro admin dashboard with dues collection, residents, pending approvals, and recent incidents",
        width: 1600,
        height: 907,
        caption: "Admin dashboard (sample data)",
      },
      {
        src: "/projects/centro/resident.webp",
        alt: "Centro resident dashboard",
        width: 1600,
        height: 906,
        caption: "Resident portal (sample data)",
      },
      {
        src: "/projects/centro/security.webp",
        alt: "Centro security guard dashboard",
        width: 1600,
        height: 898,
        caption: "Security portal (sample data)",
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
