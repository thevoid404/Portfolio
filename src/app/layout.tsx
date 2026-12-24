import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Preloader } from "@/components/ui/Preloader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://ahmedanas.me";
const SITE_TITLE =
  "Ashraf Uddin Anas (Ahmed Anas) — Full Stack & Applied AI Engineer";
const SITE_DESCRIPTION =
  "Portfolio of Ashraf Uddin Ahmed Anas (Ahmed Anas), a Dhaka-based Full Stack Developer & Applied AI Engineer building web platforms and agentic AI systems with Next.js, NestJS, PostgreSQL, and LangGraph.";
const PORTRAIT_ALT =
  "Ashraf Uddin Ahmed Anas (Ahmed Anas) — Full Stack and Applied AI Engineer in Dhaka, Bangladesh";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Ashraf Uddin Anas",
    "Ashraf Uddin Ahmed Anas",
    "Ahmed Anas",
    "Anas Ahmed",
    "Developer Anas",
    "Ashraf Uddin",
    "Full Stack Developer Bangladesh",
    "Applied AI Engineer Dhaka",
    "Next.js Developer Dhaka",
    "NestJS Developer",
    "LangGraph Engineer",
    "Aria AI",
    "Nexus Studio",
    "Southeast University CSE",
  ],
  authors: [{ name: "Ashraf Uddin Ahmed Anas", url: SITE_URL }],
  creator: "Ashraf Uddin Ahmed Anas",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Ashraf Uddin Anas — Portfolio",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/profile.jpg",
        alt: PORTRAIT_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@anas_ahmes4484",
    images: [
      {
        url: "/profile.jpg",
        alt: PORTRAIT_ALT,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ashraf Uddin Ahmed Anas",
  alternateName: [
    "Ashraf Uddin Anas",
    "Ahmed Anas",
    "Anas Ahmed",
    "Developer Anas",
    "Ashraf Uddin",
  ],
  url: "https://ahmedanas.me",
  email: "mailto:work@ahmedanas.me",
  jobTitle: "Full-Stack & Applied AI Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Southeast University",
  },
  worksFor: {
    "@type": "Organization",
    name: "Aria",
    url: "https://www.ariadesk.app/",
  },
  knowsAbout: [
    "Full-Stack Web Development",
    "Applied AI Engineering",
    "Next.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "LangGraph",
    "Agentic AI Workflows",
  ],
  sameAs: [
    "https://www.linkedin.com/in/ashraf-uddin-ahmed-anas/",
    "https://github.com/thevoid404",
    "https://contra.com/anas_ahmed_znp9glel",
    "https://www.facebook.com/asraf.uddin.anas",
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
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        {/* Entity & Site Structured Data (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-[#065F46]/15 selection:text-[#091510]">
        <SmoothScrollProvider>
          <Preloader />
          <AmbientBackground />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
