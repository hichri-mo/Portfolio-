"use client";

import { LocaleToggle } from "@/components/locale-switch";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { HomeIcon } from "lucide-react";
import { useTranslations } from "next-intl";

const ICON_CLASS =
  "rounded-3xl cursor-pointer size-full bg-background p-0 text-muted-foreground hover:text-foreground hover:bg-muted backdrop-blur-3xl border border-border transition-colors";

function DockTooltip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side="top"
        sideOffset={8}
        className="rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm shadow-lift"
      >
        <p>{label}</p>
        <TooltipArrow className="fill-primary" />
      </TooltipContent>
    </Tooltip>
  );
}

export default function Navbar() {
  const tr = useTranslations("nav");
  const a11y = useTranslations("a11y");

  return (
    <nav
      aria-label={a11y("mainNav")}
      className="pointer-events-none fixed inset-x-0 bottom-4 z-30"
    >
      <Dock className="z-50 pointer-events-auto relative h-14 p-2 w-fit mx-auto flex gap-2 border bg-card/90 backdrop-blur-3xl shadow-lift">
        <DockTooltip label={tr("home")}>
          <a href="#hero" aria-label={tr("home")}>
            <DockIcon className={ICON_CLASS}>
              <HomeIcon className="size-full" aria-hidden />
            </DockIcon>
          </a>
        </DockTooltip>

        <Separator orientation="vertical" className="h-2/3 m-auto w-px bg-border" />

        {Object.values(DATA.contact.social)
          .filter((social) => social.navbar)
          .map((social) => {
            const isExternal = social.url.startsWith("http");
            const Icon = social.icon;
            return (
              <DockTooltip key={social.name} label={social.name}>
                <a
                  href={social.url}
                  aria-label={social.name}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  <DockIcon className={ICON_CLASS}>
                    <Icon className="size-full" aria-hidden />
                  </DockIcon>
                </a>
              </DockTooltip>
            );
          })}

        <Separator orientation="vertical" className="h-2/3 m-auto w-px bg-border" />

        <DockTooltip label={tr("language")}>
          <div>
            <DockIcon className={ICON_CLASS}>
              <LocaleToggle />
            </DockIcon>
          </div>
        </DockTooltip>
        <DockTooltip label={tr("theme")}>
          <div>
            <DockIcon className={ICON_CLASS}>
              <ModeToggle className="size-full" />
            </DockIcon>
          </div>
        </DockTooltip>
      </Dock>
    </nav>
  );
}
