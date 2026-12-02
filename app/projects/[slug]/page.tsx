import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, NINETY_NINE } from "@/lib/data";
import CaseStudy from "@/components/CaseStudy";
import ProfileCase from "@/components/ProfileCase";

export function generateStaticParams() {
  return [...PROJECTS.map((p) => ({ slug: p.slug })), { slug: NINETY_NINE.slug }];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (params.slug === NINETY_NINE.slug) {
    return { title: "99designs — client design work", description: NINETY_NINE.summary };
  }
  const p = PROJECTS.find((x) => x.slug === params.slug);
  if (!p) return {};
  const title = p.title.replace("\n", " ");
  return {
    title,
    description: p.summary,
    openGraph: { title: `${title} — Chiran Perera`, description: p.summary },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  if (params.slug === NINETY_NINE.slug) return <ProfileCase />;
  const p = PROJECTS.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return <CaseStudy slug={params.slug} />;
}
