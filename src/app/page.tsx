import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Regenerative intelligence for orchards",
  description: "Grow healthier orchards with regenerative transition plans, carbon readiness, and field intelligence built around your land.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeClient />;
}
