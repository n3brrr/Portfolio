"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { CASE_STUDIES, type CaseStudySlug } from "@/data/case-studies";
import { useI18n } from "@/i18n/provider";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Paragraphs({ items }: { items: readonly string[] }) {
  return items.map((text) => (
    <p key={text} className="leading-relaxed text-muted-foreground">
      {text}
    </p>
  ));
}

export function CaseStudyContent({ slug }: { slug: CaseStudySlug }) {
  const { locale, t } = useI18n();
  const study = CASE_STUDIES[slug];
  const text = study.text[locale];

  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-12">
      <header className="flex flex-col gap-4">
        <Link
          href="/#projects"
          className="flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {t.caseStudy.back}
        </Link>
        <p className="text-sm text-muted-foreground">{t.caseStudy.label}</p>
        <h1 className="text-4xl font-semibold tracking-tighter sm:text-5xl">{study.title}</h1>
        <p className="text-lg text-pretty text-muted-foreground">{text.summary}</p>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm" className="gap-2">
            <a href={study.source} target="_blank" rel="noopener noreferrer">
              <Icons.github className="size-4" aria-hidden />
              {t.caseStudy.source}
            </a>
          </Button>
          {study.demo && (
            <Button asChild variant="outline" size="sm" className="gap-2">
              <a href={study.demo} target="_blank" rel="noopener noreferrer">
                <Icons.globe className="size-4" aria-hidden />
                Demo
              </a>
            </Button>
          )}
        </div>
      </header>
      <Section title={t.caseStudy.problem}>
        <Paragraphs items={text.problem} />
      </Section>
      <Section title={t.caseStudy.decisions}>
        <dl className="flex flex-col gap-6">
          {text.decisions.map((decision) => (
            <div key={decision.title} className="flex flex-col gap-1.5">
              <dt className="font-medium">{decision.title}</dt>
              <dd className="leading-relaxed text-muted-foreground">{decision.body}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title={t.caseStudy.result}>
        <Paragraphs items={text.result} />
      </Section>
      <Section title={t.caseStudy.change}>
        <Paragraphs items={text.change} />
      </Section>
    </main>
  );
}
