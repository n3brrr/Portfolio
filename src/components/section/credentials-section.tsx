"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { useI18n } from "@/i18n/provider";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function CredentialsSection() {
  const { data, t } = useI18n();
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex min-h-0 flex-col gap-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <h2 className="text-xl font-bold">{t.credentials.certifications}</h2>
        </BlurFade>
        <div className="flex flex-col gap-4">
          {data.certifications.map((cert, index) => (
            <BlurFade
              key={cert.name}
              delay={BLUR_FADE_DELAY * 9 + index * 0.05}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-0.5 min-w-0">
                  {cert.href ? (
                    <Link
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group font-semibold leading-snug flex items-center gap-1.5"
                    >
                      {cert.name}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                        aria-hidden
                      />
                    </Link>
                  ) : (
                    <span className="font-semibold leading-snug">
                      {cert.name}
                    </span>
                  )}
                  <span className="font-sans text-sm text-muted-foreground">
                    {cert.issuer}
                  </span>
                </div>
                <span className="text-xs tabular-nums text-muted-foreground flex-none">
                  {cert.date}
                </span>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
      <div className="flex min-h-0 flex-col gap-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <h2 className="text-xl font-bold">{t.credentials.languages}</h2>
        </BlurFade>
        <div className="flex flex-col gap-4">
          {data.languages.map((language, index) => (
            <BlurFade
              key={language.name}
              delay={BLUR_FADE_DELAY * 9 + index * 0.05}
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold leading-snug">
                  {language.name}
                </span>
                <span className="font-sans text-sm text-muted-foreground">
                  {language.level}
                </span>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </div>
  );
}
