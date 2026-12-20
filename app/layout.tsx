import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kasia Szenajch — AI Product Lab",
  description: "An independent lab for AI-native product thinking, rapid prototyping and shipped experiments by Kasia Szenajch.",
  openGraph: {
    title: "Kasia Szenajch — AI Product Lab",
    description: "From product thinking to working AI experiences.",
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
