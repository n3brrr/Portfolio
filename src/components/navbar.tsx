"use client";

import { Dock, DockIcon } from "@/components/magicui/dock";
import { LanguageToggle } from "@/components/language-toggle";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useI18n } from "@/i18n/provider";
import { MotionConfig, motion, type Variants } from "motion/react";

/** Hover, focus and tap motion for each link, matched to what it does. */
const ICON_MOTION: Record<string, Variants> = {
  home: { active: { y: [0, -4, 0, -2, 0] } },
  GitHub: { active: { rotate: [0, -14, 12, -6, 0] } },
  LinkedIn: { active: { scale: [1, 1.25, 0.95, 1.1, 1] } },
  email: { active: { x: [0, 4, -2, 0], y: [0, -4, 1, 0], rotate: [0, -14, 6, 0] } },
};

const LINK_MOTION = {
  initial: "rest",
  whileHover: "active",
  whileFocus: "active",
  whileTap: { scale: 0.9 },
} as const;

function AnimatedIcon({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <motion.span
      className="flex size-full items-center justify-center"
      variants={ICON_MOTION[name]}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {children}
    </motion.span>
  );
}

export default function Navbar() {
  const { data, t } = useI18n();
  return (
    <MotionConfig reducedMotion="user">
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30">
      <Dock className="z-50 pointer-events-auto relative h-14 p-2 w-fit mx-auto flex gap-2 border bg-card/90 backdrop-blur-3xl shadow-[0_0_10px_3px] shadow-primary/5">
        {data.navbar.map((item) => {
          const isExternal = item.href.startsWith("http");
          return (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>
                <motion.a
                  {...LINK_MOTION}
                  aria-label={t.nav.home}
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  <DockIcon className="rounded-3xl cursor-pointer size-full bg-background p-0 text-muted-foreground hover:text-foreground hover:bg-muted backdrop-blur-3xl border border-border transition-colors">
                    <AnimatedIcon name="home">
                      <item.icon className="size-full rounded-sm overflow-hidden object-contain" />
                    </AnimatedIcon>
                  </DockIcon>
                </motion.a>
              </TooltipTrigger>
              <TooltipContent
                side="top"
                sideOffset={8}
                className="rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
              >
                <p>{t.nav.home}</p>
                <TooltipArrow className="fill-primary" />
              </TooltipContent>
            </Tooltip>
          );
        })}
        <Separator
          orientation="vertical"
          className="h-2/3 m-auto w-px bg-border"
        />
        {Object.entries(data.contact.social)
          .filter(([_, social]) => social.navbar)
          .map(([key, social], index) => {
            const isExternal = social.url.startsWith("http");
            const IconComponent = social.icon;
            return (
              <Tooltip key={`social-${key}-${index}`}>
                <TooltipTrigger asChild>
                  <motion.a
                    {...LINK_MOTION}
                    aria-label={social.name}
                    href={social.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                  >
                    <DockIcon className="rounded-3xl cursor-pointer size-full bg-background p-0 text-muted-foreground hover:text-foreground hover:bg-muted backdrop-blur-3xl border border-border transition-colors">
                      <AnimatedIcon name={key}>
                        <IconComponent className="size-full rounded-sm overflow-hidden object-contain" />
                      </AnimatedIcon>
                    </DockIcon>
                  </motion.a>
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  sideOffset={8}
                  className="rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
                >
                  <p>{social.name}</p>
                  <TooltipArrow className="fill-primary" />
                </TooltipContent>
              </Tooltip>
            );
          })}
        <Separator
          orientation="vertical"
          className="h-2/3 m-auto w-px bg-border"
        />
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.div whileTap={{ scale: 0.9 }}>
              <DockIcon className="rounded-3xl cursor-pointer size-full bg-background p-0 text-muted-foreground hover:text-foreground hover:bg-muted backdrop-blur-3xl border border-border transition-colors">
                <LanguageToggle className="size-full cursor-pointer" />
              </DockIcon>
            </motion.div>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            sideOffset={8}
            className="rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
          >
            <p>{t.nav.switchTo}</p>
            <TooltipArrow className="fill-primary" />
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.div whileTap={{ scale: 0.9 }}>
              <DockIcon className="rounded-3xl cursor-pointer size-full bg-background p-0 text-muted-foreground hover:text-foreground hover:bg-muted backdrop-blur-3xl border border-border transition-colors">
                <ModeToggle className="size-full cursor-pointer" />
              </DockIcon>
            </motion.div>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            sideOffset={8}
            className="rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
          >
            <p>{t.nav.theme}</p>
            <TooltipArrow className="fill-primary" />
          </TooltipContent>
        </Tooltip>
      </Dock>
    </div>
    </MotionConfig>
  );
}
