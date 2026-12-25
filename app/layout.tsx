import type { Metadata, Viewport } from "next";
import { Handjet } from "next/font/google";
import localFont from "next/font/local";

import { ThemeProvider } from "next-themes";

import Nav from "@/components/component/nav";
import Footer from "@/components/component/footer";
import SmoothScroll from "@/components/component/smooth-scroll";

import { SITE, TOOLS } from "@/lib/content";

import "./globals.css";

// Fan-made copy of the in-game lettering. Credits are in app/fonts/README.md
const body = localFont({
  src: "./fonts/minecraft.woff2",
  weight: "400",
  variable: "--font-sans",
  adjustFontFallback: false,
});
// Draws what the font above lacks: accented letters, dashes, ©.
// Its pixel is 1/9 em instead of 1/8, so it is scaled up to match.
const bodyExtra = localFont({
  src: "./fonts/monocraft.woff2",
  weight: "400",
  variable: "--font-sans-extra",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "size-adjust", value: "112.5%" }],
});
// Letters built from square dots, like the pixels of the character.
const display = Handjet({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.github }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  keywords: [SITE.name, SITE.role, "portfolio", ...TOOLS.map((tool) => tool.name)],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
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
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#94c0ff" },
    { media: "(prefers-color-scheme: dark)", color: "#283485" },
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
      suppressHydrationWarning
      className={`${body.variable} ${bodyExtra.variable} ${display.variable}`}
    >
      <body className="min-h-[100svh] min-w-56 font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:bg-star focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <SmoothScroll />
          <Nav />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
