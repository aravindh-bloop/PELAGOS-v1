import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PELAGOS — Autonomous Maritime Sentinel Network",
  description:
    "Persistent, autonomous ocean intelligence. Distributed sentinel nodes that monitor every wave, every vessel, every threat — 24/7.",
  keywords: ["maritime surveillance", "autonomous ocean monitoring", "AMSN", "maritime security", "sentinel network"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full bg-gray-950 text-white">{children}</body>
    </html>
  );
}
