import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title}`,
  description: "Thoughtful interfaces. Reliable applications. Explore Aaron’s development stack, example projects, and opportunities to work together.",
  robots: { index: false, follow: false }, // Enable indexing after replacing sample content.
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
