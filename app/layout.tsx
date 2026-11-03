import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Founders & Builders — Build better. Grow together.",
  description: "A private community for founders and builders who are building real things.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
