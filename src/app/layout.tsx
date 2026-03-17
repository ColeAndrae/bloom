import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bloom",
  description: "Passive knowledge tracking — your learning, quantified.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#0c0c0c] antialiased">{children}</body>
    </html>
  );
}
