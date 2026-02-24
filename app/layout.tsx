import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgentQ - AI Agents Platform by Qwikbuild",
  description: "Build production-ready AI agents in minutes. Includes AI, security, hosting & everything else you need.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
