import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qomenta AI - AI-Powered Viral Engagement Made Simple",
  description: "Automatically discover viral content and generate contextual, brand-aligned comments. From video analysis to posting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
