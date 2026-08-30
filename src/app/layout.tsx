import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zam — Backend Developer",
  description:
    "Mohammad Tajut Zamzami — backend-focused developer building APIs, automation, and data-driven systems. Based in East Java, Indonesia.",
  keywords: ["backend developer", "Laravel", "Node.js", "TypeScript", "Spring Boot", "Indonesia"],
  authors: [{ name: "Mohammad Tajut Zamzami", url: "https://zam-dev.vercel.app" }],
  openGraph: {
    title: "Zam — Backend Developer",
    description:
      "Backend-focused developer building APIs, automation, and data-driven systems.",
    url: "https://zam-dev.vercel.app",
    siteName: "zam-dev",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Zam — Backend Developer",
    description: "Backend-focused developer building APIs, automation, and data-driven systems.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');if(t==='light')document.documentElement.setAttribute('data-theme','light');})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" style={{ background: "var(--bg)", color: "var(--fg)" }}>
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
