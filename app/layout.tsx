import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/Theme-provider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  // Apna asli Vercel/custom domain yahan daal dein
  metadataBase: new URL("https://your-portfolio.vercel.app"),
  title: {
  default: "Muhammad Taha | Web & Agentic AI Developer",
  template: "%s | Muhammad Taha",
},
description:
  "Portfolio of Muhammad Taha, a Web and Agentic AI Developer building modern websites, Python-powered AI agents, RAG chatbots and automation apps.",
keywords: [
  "Muhammad Taha",
  "Web Developer",
  "Agentic AI Developer",
  "Python AI Developer",
  "Next.js Developer",
  "AI Chatbot Developer",
  "Portfolio",
],
authors: [{ name: "Muhammad Taha" }],
openGraph: {
  title: "Muhammad Taha | Web & Agentic AI Developer",
  description:
    "Modern websites, Python-powered AI agents, RAG chatbots and automation. Explore my projects and services.",
  type: "website",
},
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-white text-slate-900 antialiased transition-colors duration-300 dark:bg-[#0b0f19] dark:text-white`}
      >
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}