"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { useI18n } from "@/i18n/provider";

const BLUR_FADE_DELAY = 0.04;

export default function SkillsSection() {
  const { data, t } = useI18n();
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <BlurFade delay={BLUR_FADE_DELAY * 9}>
        <h2 className="text-xl font-bold">{t.skills.title}</h2>
      </BlurFade>
      <div className="flex flex-col gap-y-5">
        {data.skillGroups.map((group, groupIndex) => (
          <div key={group.title} className="flex flex-col gap-y-2">
            <BlurFade delay={BLUR_FADE_DELAY * 10 + groupIndex * 0.05}>
              <h3 className="text-sm font-medium text-muted-foreground">
                {group.title}
              </h3>
            </BlurFade>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, id) => (
                <BlurFade
                  key={skill.name}
                  delay={BLUR_FADE_DELAY * 10 + groupIndex * 0.05 + id * 0.03}
                >
                  <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                    {skill.icon && (
                      <skill.icon className="size-4 rounded overflow-hidden object-contain" />
                    )}
                    <span className="text-foreground text-sm font-medium">
                      {skill.name}
                    </span>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
