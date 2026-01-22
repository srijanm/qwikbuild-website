import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Qwikbuild for Business - Custom Apps in Hours",
  description: "Create AI powered custom tools like dashboards, booking systems & GTM assistants. Save 75% time & money.",
};

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
