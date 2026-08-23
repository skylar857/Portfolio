import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anirudh V. — Security Engineering Portfolio",
  description: "Interactive security command center featuring a live threat sandbox, CVSS risk calculator, and system architecture telemetry.",
  openGraph: {
    title: "Anirudh V. — Security Engineering Portfolio",
    description: "Interactive security command center featuring a live threat sandbox, CVSS risk calculator, and system architecture telemetry.",
    url: "https://portfolio-wrath2.vercel.app",
    siteName: "Anirudh V. Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}