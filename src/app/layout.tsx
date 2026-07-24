import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import BackgroundNetwork from "@/components/BackgroundNetwork";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL = "https://luwi-ji.github.io/my-portfolio";

export const metadata: Metadata = {
  title: "Luwiji — Aspiring Security Analyst",
  description:
    "Portfolio of Luwiji (Lowel-Jay Rubino), a senior CS student and aspiring security analyst. Featuring certifications, TryHackMe write-ups, and cybersecurity projects.",
  metadataBase: new URL(BASE_URL),
  openGraph: {
    title: "Luwiji — Aspiring Security Analyst",
    description:
      "Portfolio of Luwiji (Lowel-Jay Rubino), a senior CS student and aspiring security analyst. Featuring certifications, TryHackMe write-ups, and cybersecurity projects.",
    url: BASE_URL,
    type: "website",
    locale: "en_US",
    siteName: "Luwiji Portfolio",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Lowel-Jay Rubino",
      alternateName: "Luwiji",
      url: BASE_URL,
      jobTitle: "Aspiring Security Analyst",
      alumniOf: "TUP-Manila",
      knowsAbout: ["Cybersecurity", "Network Security", "Threat Detection"],
    },
    {
      "@type": "WebSite",
      name: "Luwiji Portfolio",
      url: BASE_URL,
      description:
        "Portfolio of Luwiji, an aspiring security analyst featuring certifications, projects, and cybersecurity content.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface-base text-text-primary">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <BackgroundNetwork />
        <Navbar />
        <main id="main-content" className="flex-1 relative z-10">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
