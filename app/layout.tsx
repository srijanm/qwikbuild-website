import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qwikbuild - Build ready to use apps in minutes",
  description: "Includes AI, security, hosting & everything else you need. No coding skills required.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
