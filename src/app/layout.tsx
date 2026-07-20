import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/components/providers";

import "allotment/dist/style.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tryhelix.dev"),

  title: {
    default: "Helix – AI Cloud IDE & Cursor AI Alternative",
    template: "%s | Helix",
  },

  description:
    "Helix is an AI-powered cloud IDE and Cursor AI alternative that helps developers build, edit, debug, and collaborate faster. Featuring AI code generation, real-time collaboration, GitHub integration, WebContainers, and an intelligent coding assistant.",

  keywords: [
    "Helix",
    "Try Helix",
    "tryhelix.dev",
    "AI IDE",
    "Cloud IDE",
    "Cursor AI Alternative",
    "Cursor Alternative",
    "AI Code Editor",
    "Online IDE",
    "Code Editor",
    "Developer Tools",
    "Next.js",
    "TypeScript",
    "GitHub Integration",
    "WebContainer",
    "CodeMirror",
    "AI Coding Assistant",
    "Programming",
    "Collaborative Coding",
  ],

  authors: [{ name: "Helix" }],
  creator: "Helix",
  publisher: "Helix",
  applicationName: "Helix",
  category: "Developer Tools",

  openGraph: {
    type: "website",
    url: "https://tryhelix.dev",
    siteName: "Helix",
    locale: "en_US",
    title: "Helix – AI Cloud IDE & Cursor AI Alternative",
    description:
      "Code smarter with Helix. An AI-powered cloud IDE built for modern developers with intelligent code generation, real-time collaboration, GitHub integration, and browser-based development.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Helix AI Cloud IDE",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Helix – AI Cloud IDE & Cursor AI Alternative",
    description:
      "The modern AI-powered cloud IDE for developers. Build faster with AI, collaboration, WebContainers, and GitHub integration.",
    images: ["/og-image.png"],
    creator: "@tryhelix", // Change if your X username differs
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "https://tryhelix.dev",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${inter.variable} ${plexMono.variable} antialiased`}
        >
          <Providers>
            {children}
            <Toaster />
          </Providers>
        </body>
      </html>
  );
}
