"use client";

import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

/** Dock button: the icon shows the mode you will switch to (moon in light, sun in dark). */
export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const tr = useTranslations("a11y");
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? tr("switchToLight") : tr("switchToDark")}
      aria-pressed={isDark}
      className={cn("flex items-center justify-center cursor-pointer rounded-full", className)}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {/* CSS picks the icon so there is no flash before hydration */}
      <MoonIcon className="size-full dark:hidden" aria-hidden />
      <SunIcon className="size-full hidden dark:block" aria-hidden />
    </button>
  );
}
