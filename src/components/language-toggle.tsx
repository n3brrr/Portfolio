"use client";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, t, toggleLocale } = useI18n();

  // Show the *other* language code on hover? For clarity we show current locale
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn(
        "size-full rounded-full cursor-pointer flex items-center justify-center gap-0 p-0 hover:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0",
        className
      )}
      onClick={toggleLocale}
      aria-label={t.nav.switchTo}
      title={t.nav.switchTo}
    >
      {/* The language code flips over when it changes */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={locale}
          className="flex items-center justify-center font-bold tracking-widest text-[11px] leading-none select-none"
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {locale.toUpperCase()}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}

// Alternative compact variant that only shows EN/ES text - used if needed
export function LanguageToggleCompact({ className }: { className?: string }) {
  const { locale, toggleLocale } = useI18n();
  return (
    <button
      type="button"
      onClick={toggleLocale}
      className={cn(
        "size-full flex items-center justify-center text-xs font-bold tracking-widest cursor-pointer select-none",
        className
      )}
      aria-label={locale === "en" ? "ES" : "EN"}
    >
      {locale === "en" ? "ES" : "EN"}
    </button>
  );
}
