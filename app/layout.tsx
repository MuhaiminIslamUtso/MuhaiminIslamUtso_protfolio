import type { Metadata, Viewport } from "next";
import "./globals.css";
import LoadingScreen from "@/app/components/common/LoadingScreen";

export const metadata: Metadata = {
  title: {
    default: "MUHAIMIN ISLAM UTSO | Full-Stack Developer",
    template: "%s | MUHAIMIN ISLAM UTSO",
  },
  description:
    "Portfolio of Muhaimin Islam Utso (MU), a Full-Stack Developer and CSE student at AIUB specialising in Next.js, React, TypeScript, Node.js, and C#/.NET.",
  keywords: [
    "Muhaimin Islam Utso",
    "MU",
    "UTSO",
    "AIUB",
    "Full-Stack Developer",
    "portfolio",
    "React",
    "Next.js",
    "TypeScript",
    "C#",
    "software developer Bangladesh",
  ],
  authors: [{ name: "Muhaimin Islam Utso" }],
  creator: "Muhaimin Islam Utso",
  openGraph: {
    title: "MUHAIMIN ISLAM UTSO | Full-Stack Developer",
    description:
      "Portfolio of Muhaimin Islam Utso, Full-Stack Developer building scalable software applications.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.svg",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#091722",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-[#091722] text-[#F0EED9] font-sans antialiased">
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
