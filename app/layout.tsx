import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"

import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ericzhou.dev"),
  title: "Eric Zhou - AI Engineer & ML Researcher",
  description: "AI Engineer Intern at New York Life and graduate AI researcher at Columbia University. Building retrieval-augmented and agentic systems, and researching language and speech models.",
  keywords: [
    "Eric Zhou",
    "AI Engineer",
    "Machine Learning",
    "ML Researcher",
    "Software Engineer",
    "Columbia University",
    "Georgia Tech",
    "NLP",
    "Reinforcement Learning",
    "Portfolio",
  ],
  authors: [{ name: "Eric Zhou" }],
  creator: "Eric Zhou",
  publisher: "Eric Zhou",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ericzhou.dev",
    title: "Eric Zhou - AI Engineer & ML Researcher",
    description: "AI Engineer Intern at New York Life and graduate AI researcher at Columbia University.",
    siteName: "Eric Zhou Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eric Zhou - AI Engineer & ML Researcher",
    description: "AI Engineer Intern at New York Life and graduate AI researcher at Columbia.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
