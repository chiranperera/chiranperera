import type { Metadata } from "next";
import { WorkPage } from "@/components/pages/Pages";

export const metadata: Metadata = {
  title: "Work",
  description: "Sarisara Lanka — a live travel platform researched, designed and built end to end; VOLT Home Energy — a self-initiated concept project; and client design work on 99designs since 2016.",
};

export default function Page() {
  return <WorkPage />;
}
