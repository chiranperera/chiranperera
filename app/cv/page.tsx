import type { Metadata } from "next";
import { CVPage } from "@/components/pages/Pages";

export const metadata: Metadata = {
  title: "CV",
  description: "One-page CV — Chiran Perera, UX/UI designer and product builder. Sarisara Lanka (live travel platform), VOLT concept project, 99designs client work since 2016.",
};

export default function Page() {
  return <CVPage />;
}
