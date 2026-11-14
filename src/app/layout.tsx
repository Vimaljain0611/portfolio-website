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
    default: `${profile.name} — ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: `${profile.role} based in ${profile.location}. ${profile.bio.split(".")[0]}.`,
  keywords: [profile.role, ...profile.skills.slice(0, 6), profile.location],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description: `${profile.role} based in ${profile.location}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: `${profile.role} based in ${profile.location}.`,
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
  jobTitle: "Full-Stack Software Engineer",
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
    "Full-Stack Development",
    "Node.js",
    "React",
    "MERN Stack",
    "TypeScript",
    "Python",
    "FastAPI",
    "Retrieval-Augmented Generation (RAG)",
    "System Design & Architecture",
    "MongoDB",
    "Redis",
    "Socket.io",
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
