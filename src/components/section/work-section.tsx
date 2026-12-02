/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import Markdown from "react-markdown";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/i18n/provider";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="size-8 md:size-10 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center text-[11px] font-semibold text-muted-foreground select-none">
        {alt.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  const { data, t } = useI18n();
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={data.work[0]?.company}
      className="w-full grid gap-6"
    >
      {data.work.map((work) => {
        const current = work.roles[0];
        const first = work.roles[work.roles.length - 1];
        return (
          <AccordionItem
            key={work.company}
            value={work.company}
            className="w-full border-b-0 grid gap-2"
          >
            <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
              <div className="flex items-center gap-x-3 justify-between w-full text-left">
                <div className="flex items-center gap-x-3 flex-1 min-w-0">
                  <LogoImage src={work.logoUrl} alt={work.company} />
                  <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                    <div className="font-semibold leading-none flex items-center gap-2">
                      {work.company}
                      <span className="relative inline-flex items-center w-3.5 h-3.5">
                        <ChevronRight
                          className={cn(
                            "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                            "translate-x-0 opacity-0",
                            "group-hover:translate-x-1 group-hover:opacity-100",
                            "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0"
                          )}
                        />
                        <ChevronDown
                          className={cn(
                            "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                            "opacity-0 rotate-0",
                            "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180"
                          )}
                        />
                      </span>
                    </div>
                    <div className="font-sans text-sm text-muted-foreground">
                      {current.title}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                  <span>
                    {first.start} - {current.end ?? t.work.present}
                  </span>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="p-0 ml-13 flex flex-col gap-3 text-xs sm:text-sm text-muted-foreground">
              {work.roles.length > 1 && (
                <ul className="flex flex-col gap-1">
                  {work.roles.map((role) => (
                    <li
                      key={role.title}
                      className="flex items-baseline justify-between gap-3"
                    >
                      <span className="font-medium text-foreground">
                        {role.title}
                      </span>
                      <span className="text-xs tabular-nums">
                        {role.start} - {role.end ?? t.work.present}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="prose max-w-full text-pretty font-sans text-xs sm:text-sm leading-relaxed text-muted-foreground dark:prose-invert prose-p:my-1 prose-ul:my-1 prose-li:my-0.5">
                <Markdown>{work.description}</Markdown>
              </div>
              {work.badges.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {work.badges.map((badge) => (
                    <Badge
                      key={badge}
                      className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                      variant="outline"
                    >
                      {badge}
                    </Badge>
                  ))}
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
