"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

/** Switch locale while keeping the current path, hash and scroll position. */
export function useSwitchLocale() {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const switchTo = (next: Locale) => {
    const hash = window.location.hash.replace(/^#/, "");
    startTransition(() => {
      router.replace(
        { pathname, ...(hash ? { hash } : {}) },
        { locale: next, scroll: false }
      );
    });
  };

  return { switchTo, isPending };
}

/** Segmented EN / FR switch (top right). */
export function LocaleSwitch({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const tr = useTranslations("a11y");
  const { switchTo, isPending } = useSwitchLocale();

  return (
    <div
      role="group"
      aria-label={tr("languageGroup")}
      className={cn(
        "flex items-center gap-0.5 rounded-full border bg-card p-0.5 shadow-sm",
        isPending && "opacity-70",
        className
      )}
    >
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={active}
            onClick={() => !active && switchTo(l)}
            className={cn(
              "h-7 min-w-9 rounded-full px-2 text-xs font-semibold uppercase tracking-wide transition-colors cursor-pointer",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

/** Dock button: toggles to the other locale. */
export function LocaleToggle({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const tr = useTranslations("a11y");
  const { switchTo } = useSwitchLocale();
  const next: Locale = locale === "en" ? "fr" : "en";

  return (
    <button
      type="button"
      aria-label={tr("switchLanguage")}
      onClick={() => switchTo(next)}
      className={cn(
        "flex items-center justify-center size-full cursor-pointer text-[11px] font-bold uppercase tracking-wide",
        className
      )}
    >
      <span lang={next}>{next}</span>
    </button>
  );
}
