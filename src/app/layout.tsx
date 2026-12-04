import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import BackToTop from "@/components/site/BackToTop";
import BackgroundNetwork from "@/components/site/BackgroundNetwork";
import RevealObserver from "@/components/site/RevealObserver";
import { links, profile, SITE_URL } from "@/content/site";
import "./globals.css";

const sans = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = `${profile.name} — ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.description,
  applicationName: "Luwiji",
  authors: [{ name: profile.name, url: SITE_URL }],
  keywords: [
    "Lowel-Jay Rubino",
    "Luwiji",
    "software engineer",
    "full-stack developer",
    "product builder",
    "Next.js",
    "AI engineering",
    "cybersecurity",
    "Philippines",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Lowel-Jay Rubino",
    title,
    description: profile.description,
  },
  twitter: { card: "summary_large_image", title, description: profile.description },
};

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: "Luwiji",
  url: SITE_URL,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Parañaque City", addressCountry: "PH" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Technological University of the Philippines – Manila" },
  sameAs: [links.github, links.linkedin, links.tryhackme, links.instagram],
  knowsAbout: ["Full-stack development", "Next.js", "TypeScript", "PostgreSQL", "AI engineering", "Cybersecurity"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${serif.variable} antialiased`}>
      <head>
        {/* Marks JS as available before paint so scroll reveals never hide content for no-JS visitors. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-bg text-fg">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <BackgroundNetwork />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <RevealObserver />
      </body>
    </html>
  );
}
