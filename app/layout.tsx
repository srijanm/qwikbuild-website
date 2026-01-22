import type { Metadata } from "next";
import "./globals.css";
import { AtmosphericBackground } from "@/components/ui";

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
      <body className="antialiased">
        <AtmosphericBackground />
        {children}
      </body>
    </html>
  );
}
