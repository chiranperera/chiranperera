import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/Pages";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Chiran Perera about UX/UI design, design systems or design evaluation work — remote, from Sri Lanka.",
};

export default function Page() {
  return <ContactPage />;
}
