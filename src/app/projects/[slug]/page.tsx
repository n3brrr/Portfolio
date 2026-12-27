import type { Metadata } from "next";
import { CaseStudyContent } from "@/components/case-study-content";
import { CASE_STUDIES, caseStudySlugs, type CaseStudySlug } from "@/data/case-studies";

type Props = { params: Promise<{ slug: string }> };

// Only the slugs below exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug as CaseStudySlug;
  const { title, text } = CASE_STUDIES[slug];
  const description = text.en.summary;
  const url = `/projects/${slug}`;
  return {
    title: `${title}: case study`,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title}: case study`, description, url, type: "article" },
    twitter: { title: `${title}: case study`, description, card: "summary_large_image" },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <CaseStudyContent slug={slug as CaseStudySlug} />;
}
