import type { Metadata } from "next";
import { StudioPage } from "@/components/pages/Pages";

export const metadata: Metadata = {
  title: "About",
  description: "Chiran Perera — UX/UI designer and product builder in Sri Lanka. How I work, skills and tools, and public profiles to verify the work.",
};

export default function Page() {
  return <StudioPage />;
}
