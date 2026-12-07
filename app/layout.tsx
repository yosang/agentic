import type { Metadata } from "next";
import { Geist, Geist_Mono, Host_Grotesk } from "next/font/google";
import { CourseShell } from "@/components/CourseShell";
import { getCourseTree } from "@/lib/course";
import { getDictionary } from "@/lib/i18n/dict";
import "./globals.css";

const displayFont = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const bodyFont = Geist({
  subsets: ["latin"],
  variable: "--font-body",
});

const monoFont = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const defaultSite = getDictionary("no").site;

export const metadata: Metadata = {
  title: defaultSite.title,
  description: defaultSite.description,
  authors: [{ name: "Yosmel Chiang", url: "https://www.linkedin.com/in/yosmel-chiang/" }],
  creator: "Yosmel Chiang",
};

const LANG_INIT_SCRIPT =
  'document.documentElement.lang=(location.pathname==="/en"||location.pathname.startsWith("/en/"))?"en":"nb";';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sectionsByLocale = {
    no: getCourseTree("no"),
    en: getCourseTree("en"),
  };

  return (
    <html
      lang="nb"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_INIT_SCRIPT }} />
      </head>
      <body>
        <CourseShell sectionsByLocale={sectionsByLocale}>{children}</CourseShell>
      </body>
    </html>
  );
}
