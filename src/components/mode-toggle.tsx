"use client";

import { Button } from "@/components/ui/button";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { flushSync } from "react-dom";

export function ModeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();

  /** The new theme grows as a circle from the button, where the browser supports it. */
  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    const next = theme === "dark" ? "light" : "dark";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reducedMotion) {
      setTheme(next);
      return;
    }
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--theme-x", `${left + width / 2}px`);
    root.style.setProperty("--theme-y", `${top + height / 2}px`);
    document.startViewTransition(() => flushSync(() => setTheme(next)));
  }

  return (
    <Button
      type="button"
      variant="link"
      size="icon"
      className={cn("relative", className)}
      onClick={toggleTheme}
      aria-label={t.nav.theme}
    >
      <SunIcon className="h-full w-full rotate-0 scale-100 transition-transform duration-500 motion-reduce:transition-none dark:-rotate-90 dark:scale-0" />
      <MoonIcon className="absolute inset-0 m-auto h-full w-full rotate-90 scale-0 transition-transform duration-500 motion-reduce:transition-none dark:rotate-0 dark:scale-100" />
    </Button>
  );
}
