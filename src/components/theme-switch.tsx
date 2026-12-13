"use client";

import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

/** Segmented light / dark switch (top right). */
export function ThemeSwitch({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const tr = useTranslations("a11y");

  const options = [
    { value: "light", label: tr("light"), Icon: SunIcon },
    { value: "dark", label: tr("dark"), Icon: MoonIcon },
  ] as const;

  return (
    <div
      role="group"
      aria-label={tr("themeGroup")}
      className={cn(
        "flex items-center gap-0.5 rounded-full border bg-card p-0.5 shadow-sm",
        className
      )}
    >
      {options.map(({ value, label, Icon }) => {
        const active = mounted && resolvedTheme === value;
        return (
          <button
            key={value}
            type="button"
            aria-label={label}
            aria-pressed={active}
            onClick={() => setTheme(value)}
            className={cn(
              "flex h-7 w-9 items-center justify-center rounded-full transition-colors cursor-pointer",
              // The `dark` class on <html> mirrors the resolved theme, so CSS styles
              // the active side correctly from the first paint (no hydration flash).
              value === "light"
                ? "bg-primary text-primary-foreground dark:bg-transparent dark:text-muted-foreground dark:hover:text-foreground"
                : "text-muted-foreground hover:text-foreground dark:bg-primary dark:text-primary-foreground"
            )}
          >
            <Icon className="size-3.5" aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
