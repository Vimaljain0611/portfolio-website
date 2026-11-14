// src/app/layout.tsx
// MINIMAL root layout — only html/body/fonts/globals.
// Public pages use <PublicLayout> (Navbar+Footer) explicitly.
// The showcase route uses its own distinct layout — no Navbar/Footer bleeds in.
import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "https://vimaljain.site"),
  title: {
    default: `${profile.name} — Full-Stack • MERN • Backend • AI Engineer`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Full-Stack Software Engineer & MERN Developer with 5+ years of experience specializing in Node.js backends, React applications, and production RAG pipelines. Available for Full Stack, Backend, FDE, and Freelance engineering opportunities.",
  keywords: [
    "Vimal Jain",
    "Full Stack Developer",
    "Full Stack Software Engineer",
    "MERN Stack Developer",
    "Backend Developer",
    "Backend Engineer",
    "Frontend Developer",
    "Frontend Engineer",
    "Forward Deployed Engineer",
    "FDE",
    "Node.js Developer",
    "React Developer",
    "TypeScript",
    "AI Engineer",
    "GenAI Developer",
    "RAG Developer",
    "Retrieval Augmented Generation",
    "FastAPI",
    "Python Developer",
    "System Design & Architecture",
    "Freelance Full Stack Developer",
    "Freelance Software Engineer",
    "Surat Developer",
    "Gujarat",
    "India",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: `${profile.name} — Full-Stack • MERN • Backend • AI Engineer`,
    description:
      "Full-Stack Software Engineer & MERN Developer specializing in Node.js backends, React applications, and production RAG pipelines.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Full-Stack • MERN • Backend • AI Engineer`,
    description:
      "Full-Stack Software Engineer & MERN Developer specializing in Node.js backends, React applications, and production RAG pipelines.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

const themeScript = `
  (function() {
    try {
      var saved = localStorage.getItem('theme');
      if (saved === 'light') {
        document.documentElement.classList.add('light');
      } else {
        document.documentElement.classList.remove('light');
      }
    } catch (e) {}
  })();
`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full-Stack Software Engineer & Backend Architect",
  description:
    "Full-Stack Software Engineer with 5+ years of experience specializing in Node.js backend systems, MERN stack, Python/FastAPI, production RAG pipelines, and real-time distributed applications. Available for Full Stack, Backend, FDE, and Engineering roles.",
  url: "https://vimaljain.site",
  sameAs: [
    profile.socials.github,
    profile.socials.linkedin,
  ].filter(Boolean),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Full Stack Development",
    "MERN Stack",
    "Backend Engineering",
    "Frontend Engineering",
    "Forward Deployed Engineering (FDE)",
    "Node.js",
    "Express.js",
    "React.js",
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "Retrieval-Augmented Generation (RAG)",
    "Vector Search & Pinecone",
    "VoyageAI",
    "Gemini LLM",
    "System Design & Architecture",
    "MongoDB",
    "Redis",
    "Socket.io",
    "AWS S3",
    "REST API Design",
  ],
  hasOccupation: [
    {
      "@type": "Occupation",
      name: "Full Stack Developer",
    },
    {
      "@type": "Occupation",
      name: "Backend Engineer",
    },
    {
      "@type": "Occupation",
      name: "Frontend Developer",
    },
    {
      "@type": "Occupation",
      name: "Forward Deployed Engineer (FDE)",
    },
    {
      "@type": "Occupation",
      name: "AI & RAG Application Engineer",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-ink text-paper font-sans min-h-screen flex flex-col transition-colors duration-200">
        {/* No Navbar/Footer here — public pages use <PublicLayout>,
            showcase uses its own isolated layout wrapper */}
        {children}
      </body>
    </html>
  );
}
