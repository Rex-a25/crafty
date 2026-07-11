import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Event Craft | Your Trusted Partner for Corporate Events in Nigeria",
  description: "Event Craft specializes exclusively in corporate events — from executive retreats to large-scale conferencing. Headquartered in Abuja, Nigeria.",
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

