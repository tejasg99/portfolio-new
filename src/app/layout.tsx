import type { Metadata, Viewport } from "next";
import { Space_Mono, Ubuntu } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { TouchHover } from "@/components/layout/touch-hover";

// Space Grotesk is linked from Google Fonts in <head> (see below): next/font
// under Turbopack can't resolve its kit-style font URLs. --font-space-grotesk
// is set in globals.css.
const ubuntu = Ubuntu({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
  variable: "--font-ubuntu",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const viewport: Viewport = {
  themeColor: "#09080b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Tejas Gawade | Full Stack Developer",
  description: "Full stack developer building REST APIs with Python, FastAPI and PostgreSQL, and web apps with Next.js, React and the MERN stack.",
  keywords: [
    "Full Stack Developer",
    "Python Developer",
    "FastAPI",
    "PostgreSQL",
    "MERN",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "Portfolio",
    "React Native",
    "Node.js",
  ],
  authors: [{ name: "Tejas Gawade" }],
  openGraph: {
    title: "Tejas Gawade | Full Stack Developer",
    description: "Full stack developer building REST APIs with Python, FastAPI and PostgreSQL, and web apps with Next.js, React and the MERN stack.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${ubuntu.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>
          <SmoothScrollProvider>
            <TouchHover />
            <Navbar />
            <main>{children}</main>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
