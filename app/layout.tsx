import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Katarzyna Szenajch — Product & AI Projects",
  description: "Selected product and AI projects by Katarzyna Szenajch.",
  openGraph: {
    title: "Katarzyna Szenajch — Product & AI Projects",
    description: "Senior Product Manager building and testing AI-powered products.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
