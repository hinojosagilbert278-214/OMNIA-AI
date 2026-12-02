import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OMNIA AI",
  description: "One Intelligence. Multiple Engines.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
