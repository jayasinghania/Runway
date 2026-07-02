import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Runway — Structured prep for FAANG interviews",
  description:
    "56-day DSA plan, 75 CS fundamentals topics, and Claude-powered mock interviews. Built by an engineer prepping for FAANG.",
  openGraph: {
    title: "Runway — Structured prep for FAANG interviews",
    description:
      "56-day DSA plan, 75 CS fundamentals topics, and Claude-powered mock interviews.",
    type: "website",
    siteName: "Runway",
  },
  twitter: {
    card: "summary_large_image",
    title: "Runway — Structured prep for FAANG interviews",
    description:
      "56-day DSA plan, 75 CS fundamentals topics, and Claude-powered mock interviews.",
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