/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";
import type { CaseStudySlug } from "@/data/case-studies";
import { useI18n } from "@/i18n/provider";
import { HomelabDiagram } from "@/components/diagrams/homelab-diagram";
import { TransferDiagram } from "@/components/diagrams/transfer-diagram";

const DIAGRAMS = { transfer: TransferDiagram, homelab: HomelabDiagram };

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full h-48 bg-muted" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-48 object-cover"
      onError={() => setImageError(true)}
    />
  );
}

type ProjectLinkItem = {
  icon: React.ReactNode;
  type: string;
  href: string;
};

interface Props {
  title: string;
  href?: string;
  description: string;
  dates?: string;
  note?: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  visual?: keyof typeof DIAGRAMS;
  links?: readonly ProjectLinkItem[];
  caseStudy?: CaseStudySlug;
  className?: string;
}

function LinkBadges({
  links,
  className,
}: {
  links: readonly ProjectLinkItem[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {links.map((link, idx) => (
        <Link
          href={link.href}
          key={idx}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          <Badge
            className="flex items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90"
            variant="default"
          >
            {link.icon}
            {link.type}
          </Badge>
        </Link>
      ))}
    </div>
  );
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  note,
  tags,
  image,
  video,
  visual,
  links,
  caseStudy,
  className,
}: Props) {
  const { t } = useI18n();
  const hasMedia = Boolean(video || image);
  const hasLinks = Boolean(links && links.length > 0);
  const Diagram = !hasMedia && visual ? DIAGRAMS[visual] : null;

  const media = video ? (
    <video
      src={video}
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-48 object-cover"
    />
  ) : (
    <ProjectImage src={image ?? ""} alt={title} />
  );

  return (
    <div
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 hover:ring-muted transition-all duration-200",
        href && "cursor-pointer",
        className
      )}
    >
      {Diagram && <Diagram />}
      {hasMedia && (
        <div className="relative shrink-0">
          {href ? (
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              {media}
            </Link>
          ) : (
            media
          )}
          {hasLinks && (
            <LinkBadges links={links!} className="absolute top-2 right-2" />
          )}
        </div>
      )}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            {(dates || note) && (
              <div className="flex flex-wrap items-center gap-2">
                {dates && (
                  <time className="text-xs text-muted-foreground">{dates}</time>
                )}
                {note && (
                  <Badge
                    className="text-[10px] font-medium h-5 w-fit px-2"
                    variant="secondary"
                  >
                    {note}
                  </Badge>
                )}
              </div>
            )}
          </div>
          {href && (
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              aria-label={t.projects.open.replace("{title}", title)}
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {caseStudy && (
          <Link
            href={`/projects/${caseStudy}`}
            className="w-fit text-xs font-medium underline underline-offset-4 hover:text-muted-foreground"
          >
            {t.projects.caseStudy}
            <span className="sr-only">: {title}</span>
          </Link>
        )}
        {!hasMedia && hasLinks && <LinkBadges links={links!} />}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
