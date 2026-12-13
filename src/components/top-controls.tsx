"use client";

import { LocaleSwitch } from "@/components/locale-switch";
import { ThemeSwitch } from "@/components/theme-switch";
import { useTranslations } from "next-intl";

export default function TopControls() {
  const tr = useTranslations("a11y");
  return (
    <div
      role="toolbar"
      aria-label={tr("preferences")}
      className="fixed top-4 right-4 z-40 flex items-center gap-2"
    >
      <ThemeSwitch />
      <LocaleSwitch />
    </div>
  );
}
